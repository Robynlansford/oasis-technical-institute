/* Shared site chrome behaviour — N1b nav.
 * Two jobs only: frost the bar once the page has scrolled, and run the
 * mobile disclosure with real keyboard semantics. No scroll-linked
 * animation (Hallmark: cut motion before adding it).
 */
(function () {
  var nav = document.querySelector('.snav');
  if (!nav) return;

  /* ---- frost on scroll ---- */
  var frosted = false;
  function onScroll() {
    var past = (window.scrollY || window.pageYOffset) > 8;
    if (past !== frosted) {
      frosted = past;
      nav.classList.toggle('is-frosted', frosted);
    }
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- mobile disclosure ---- */
  var toggle = nav.querySelector('.snav__toggle');
  var panel = nav.querySelector('.snav__links');
  if (!toggle || !panel) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  setOpen(false);

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Escape closes and returns focus to the trigger.
  nav.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Following a link closes the panel.
  panel.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // Widening past the breakpoint clears the open state so the desktop
  // row isn't left in a stale collapsed mode.
  var wide = matchMedia('(min-width: 1001px)');
  var onChange = function (e) { if (e.matches) setOpen(false); };
  if (wide.addEventListener) wide.addEventListener('change', onChange);
  else wide.addListener(onChange);
})();
