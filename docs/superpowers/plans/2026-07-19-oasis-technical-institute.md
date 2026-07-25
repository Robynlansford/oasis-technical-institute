# Oasis Technical Institute — Implementation Plan

> **For agentic workers:** Use the executing-plans skill (or dispatch a fresh subagent per task) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete operational blueprint for the Oasis Technical Institute — a dual-side (aviation + skilled trades) 5-year program with ESOP ownership and division incubator model.

**Architecture:** Phase-based development covering curriculum design, financial/ESOP modeling, legal/regulatory mapping, admissions framework, and go-to-market strategy. Each phase produces a documented deliverable.

**Tech Stack:** Research, analysis, documentation. No software needed for this plan — all deliverables are strategic documents.

## Global Constraints

- 5-year program duration
- Graduates hold all certifications from both aviation and trades by end of Year 4
- ESOP ownership structure with annuity retirement account
- Division launch pathway with knowledge certification + financial backing
- Open to everyone — no restrictions on age, background, or experience
- Student tuition covered by company investment (no student debt)

---

### Task 1: Curriculum Architecture — Shared Core (Years 1–2)

**Files:**
- Create: `docs/superpowers/curriculum/core-curriculum.md`

**Interfaces:**
- Consumes: None (foundation document)
- Produces: Detailed Year 1–2 curriculum with weekly schedules, learning outcomes, assessment methods, and facility/equipment requirements

- [ ] **Step 1: Define shared core learning objectives**

Research and document the foundational skills every graduate needs regardless of specialization:
- Safety protocols (aviation + trades + general workplace)
- Technical reading/math fundamentals
- Physical fitness and ergonomics
- Communication and teamwork
- Financial literacy and business basics
- Introduction to both aviation and trades (awareness-level exposure)

- [ ] **Step 2: Map Year 1 semester-by-semester schedule**

Create a detailed Week 1–Week 40 schedule for Year 1 covering:
- Daily/weekly time blocks
- Rotation schedule between aviation intro and trades intro modules
- Hands-on lab hours vs classroom hours ratio
- Assessment milestones

- [ ] **Step 3: Map Year 2 semester-by-semester schedule**

Create a detailed Week 41–Week 80 schedule for Year 2 covering:
- Progressive skill building
- First certification exam preparations
- Physical conditioning requirements
- Business fundamentals deep-dive

- [ ] **Step 4: Document facility and equipment requirements for core**

List every piece of equipment, aircraft, vehicles, tools, and space needed for Years 1–2:
- Classroom space requirements
- Workshop space (metal fab, construction, plumbing, electrical)
- Aviation ground training equipment
- Vehicles (auto/diesel fleet for training)
- Safety equipment and PPE inventory

- [ ] **Step 5: Write the core curriculum document**

Compile all research into `docs/superpowers/curriculum/core-curriculum.md` with:
- Learning objectives per module
- Weekly schedule templates
- Assessment and grading rubrics
- Equipment and facility list
- Instructor-to-student ratios

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/curriculum/core-curriculum.md
git commit -m "docs: define shared core curriculum for years 1-2"
```

---

### Task 2: Aviation Track Curriculum (Years 3–4)

**Files:**
- Create: `docs/superpowers/curriculum/aviation-track.md`

**Interfaces:**
- Consumes: Core curriculum prerequisites from Task 1
- Produces: Detailed aviation certification roadmap with FAA requirements, flight hours, ground school, and A&P certification path

- [ ] **Step 1: Research FAA certification requirements**

Document exact requirements for each aviation credential:
- Private Pilot License (PPL) — minimum 40 flight hours, knowledge test, checkride
- Commercial Pilot License (CPL) — minimum 250 flight hours
- Instrument Rating — 40 instrument flight hours
- Multi-Engine Rating — requirements and training
- Rotor-wing (Helicopter) Private & Commercial — requirements
- Airframe & Powerplant (A&P) — 1,900 training hours or 18-month Part 141 school
- Fundamentals of Instructing (FOI) — if applicable

- [ ] **Step 2: Map Year 3 aviation progression**

Create a semester-by-semester plan showing how certifications stack:
- Which licenses come first
- Flight hour accumulation timeline
- Ground school scheduling
- A&P training integration with flight training
- Written exam dates and checkride targets

- [ ] **Step 3: Map Year 4 aviation progression**

Complete remaining certifications:
- Advanced ratings and endorsements
- Cross-country flight requirements
- Night flying, VFR/IFR proficiency
- A&P license completion and practical tests
- Simultaneous maintenance and flight training logistics

- [ ] **Step 4: Document aviation facility/equipment needs**

Specific to aviation training:
- Aircraft fleet (fixed-wing mix, helicopter)
- Flight simulator requirements
- Maintenance hangar and tooling
- Flight operations base requirements
- Weather briefing and dispatch systems

- [ ] **Step 5: Write the aviation track document**

Compile into `docs/superpowers/curriculum/aviation-track.md`:
- Certification roadmap with timelines
- FAA regulatory compliance notes
- Fleet acquisition recommendations
- Instructor qualifications required
- Cost estimates per certification path

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/curriculum/aviation-track.md
git commit -m "docs: define aviation track curriculum and certification roadmap"
```

---

### Task 3: Trades Track Curriculum (Years 3–4)

**Files:**
- Create: `docs/superpowers/curriculum/trades-track.md`

**Interfaces:**
- Consumes: Core curriculum prerequisites from Task 1
- Produces: Detailed trades certification roadmap with all 8 specialty areas mapped

- [ ] **Step 1: Research each trade certification pathway**

Document requirements for all 8 trades:
- Metal fabrication — AWS welding certifications, CNC operation
- General construction — OSHA 30-hour, NCCER carpentry, equipment operation
- Well drilling — rig operation, geology basics, safety protocols
- Well pump maintenance — pump types, troubleshooting, installation
- Water filtration — system design, installation, maintenance, NSF standards
- Plumbing apprenticeship — state licensing requirements, journeyman path
- Electrical apprenticeship — state licensing, NEC code, journeyman path
- Auto & diesel mechanics — ASE certifications, diesel engine specialization

- [ ] **Step 2: Map Year 3 trades progression**

Create a rotation/stacking schedule:
- Which trades can be done simultaneously vs sequentially
- Apprenticeship vs classroom balance
- Field placement opportunities
- Certification exam scheduling

- [ ] **Step 3: Map Year 4 trades progression**

Complete remaining certifications:
- Advanced trade combinations
- Cross-trade integration projects
- Final certification exams
- Capstone trade project

- [ ] **Step 4: Document trades facility/equipment needs**

Specific to trades training:
- Welding bays and materials
- Construction training site (structure being built)
- Well drilling simulation or real rig access
- Plumbing/electrical training walls and panels
- Auto/diesel bay with lifts and diagnostic equipment
- Water filtration demonstration systems

- [ ] **Step 5: Write the trades track document**

Compile into `docs/superpowers/curriculum/trades-track.md`:
- Certification roadmap with timelines
- Trade-specific regulatory notes
- Equipment and facility list
- Industry partnership recommendations
- Cost estimates per trade path

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/curriculum/trades-track.md
git commit -m "docs: define trades track curriculum and certification roadmap"
```

---

### Task 4: Year 5 Capstone & Transition Program

**Files:**
- Create: `docs/superpowers/curriculum/year5-capstone.md`

**Interfaces:**
- Consumes: All prior curriculum documents
- Produces: Year 5 structure with internship/division incubator options, graduation criteria, ESOP onboarding

- [ ] **Step 1: Design capstone pathways**

Two tracks for Year 5:
- **Track A — Internship:** Placement within an existing Oasis division, mentored by experienced professionals, real-world project delivery
- **Track B — Division Incubator:** Develop and execute a business plan for a new Oasis division, with mentorship and seed capital

- [ ] **Step 2: Define graduation criteria**

Requirements for graduation:
- All targeted certifications completed
- ESOP enrollment confirmed
- Annuity account established
- Knowledge certification passed (for division launch track)
- Business plan approved (for incubator track) or internship evaluation completed

- [ ] **Step 3: Document ESOP onboarding process**

Step-by-step enrollment for graduates:
- ESOP trust establishment
- Share allocation formula
- Vesting schedule
- Dividend distribution mechanism
- Annuity account setup and contribution structure

- [ ] **Step 4: Write the Year 5 document**

Compile into `docs/superpowers/curriculum/year5-capstone.md`:
- Capstone pathway descriptions
- Graduation requirements checklist
- ESOP onboarding procedures
- Division launch application process

- [ ] **Step 5: Commit**

```bash
git add docs/superpowers/curriculum/year5-capstone.md
git commit -m "docs: define year 5 capstone, graduation, and esop onboarding"
```

---

### Task 5: ESOP & Financial Model

**Files:**
- Create: `docs/superpowers/finance/esop-financial-model.md`

**Interfaces:**
- Consumes: None (standalone financial analysis)
- Produces: Complete financial model covering tuition funding, revenue projections, ESOP structure, annuity calculations, and division economics

- [ ] **Step 1: Define revenue streams**

Map all sources of revenue for the Oasis company:
- Division service contracts (aviation services, trades services)
- Division franchise/incubator fees (revenue share from graduate-led divisions)
- Government/veteran benefits (GI Bill, workforce development grants)
- Corporate training partnerships
- Equipment leasing or sales
- Any other relevant streams

- [ ] **Step 2: Build cost structure**

Document all operating costs:
- Per-student training cost (instructor salaries, equipment, materials, aircraft fuel, facilities)
- Administrative overhead
- ESOP contributions (company profit allocated to employee stock)
- Annuity contributions (company-funded portion)
- Marketing and admissions
- Regulatory compliance and accreditation

- [ ] **Step 3: Model ESOP structure**

Calculate the ownership economics:
- Company valuation at founding
- ESOP trust contribution percentage of profits
- Share allocation per graduate
- Dividend yield projections
- Buyback/exit provisions
- Tax advantages of ESOP structure

- [ ] **Step 4: Model annuity growth**

Project annuity accumulation:
- Annual contribution from company profits
- Expected rate of return
- Growth projection over 10, 20, 30 years
- Distribution options at retirement age

- [ ] **Step 5: Model division economics**

Financials for a graduate launching their own division:
- Seed capital range (low/mid/high complexity divisions)
- Revenue potential per division type
- Oasis revenue share or loan repayment structure
- Break-even timeline
- Profitability projections

- [ ] **Step 6: Write the financial model document**

Compile into `docs/superpowers/finance/esop-financial-model.md`:
- Revenue stream breakdown with estimates
- Cost structure with per-student metrics
- ESOP ownership model with calculations
- Annuity growth projections
- Division economics and ROI
- 5-year and 10-year company projections

- [ ] **Step 7: Commit**

```bash
git add docs/superpowers/finance/esop-financial-model.md
git commit -m "docs: build complete esop financial model and revenue projections"
```

---

### Task 6: Legal, Regulatory & Compliance Framework

**Files:**
- Create: `docs/superpowers/legal/regulatory-framework.md`

**Interfaces:**
- Consumes: None (standalone legal research)
- Produces: Complete regulatory map for all certifications, ESOP formation requirements, and business licensing

- [ ] **Step 1: Map aviation regulatory requirements**

FAA and DOT compliance:
- Part 141 Pilot School certification (or Part 61 alternative)
- Part 147 Aviation Maintenance Technician School certification for A&P
- Aircraft airworthiness and registration
- Insurance requirements for flight training
- Instructor certification requirements

- [ ] **Step 2: Map trades regulatory requirements**

State and federal licensing:
- OSHA compliance for training facility
- State contractor licensing for construction training
- Plumbing and electrical apprentice program registration
- ASE program accreditation for auto/diesel
- AWS accreditation for welding/fabrication
- Well drilling licensing requirements by state

- [ ] **Step 3: ESOP formation requirements**

Legal structure for employee ownership:
- ERISA compliance
- IRS qualification requirements for ESOP
- Trustee selection and fiduciary duties
- Valuation requirements (annual independent appraisal)
- State corporate formation considerations

- [ ] **Step 4: Division operating framework**

Legal structure for graduate-led divisions:
- DBA/LLC formation under Oasis umbrella
- Operating agreement templates
- Insurance requirements per division type
- Contracting and liability frameworks
- Brand licensing agreement

- [ ] **Step 5: Write the regulatory framework document**

Compile into `docs/superpowers/legal/regulatory-framework.md`:
- Regulatory checklist by certification type
- Step-by-step ESOP formation guide
- Required licenses and accreditations
- Timeline for compliance milestones
- Recommended legal counsel specialties

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/legal/regulatory-framework.md
git commit -m "docs: map all regulatory requirements and esop formation"
```

---

### Task 7: Admissions, Student Lifecycle & Operations

**Files:**
- Create: `docs/superpowers/operations/admissions-lifecycle.md`
- Create: `docs/superpowers/operations/operations-manual.md`

**Interfaces:**
- Consumes: Curriculum documents for prerequisite mapping
- Produces: Admissions framework, student lifecycle management, and daily operations guide

- [ ] **Step 1: Design admissions framework**

Since the school is open to everyone:
- Application process (simple, accessible)
- Prerequisites (minimal — basic literacy, physical fitness baseline)
- Entrance assessment (aptitude, interests, physical capability)
- Class size limits per cohort
- Rolling admissions vs semester-based intake
- Scholarship/financial aid alignment (if any government funding)

- [ ] **Step 2: Map student lifecycle**

End-to-end student journey:
- Pre-enrollment (application to acceptance)
- Orientation and onboarding
- Year 1–2: Core training milestones
- Year 3–4: Certification tracking and progress reviews
- Year 5: Capstone selection and ESOP onboarding
- Post-graduation: Employment, division launch, or continued education

- [ ] **Step 3: Define instructor qualifications**

Requirements for teaching staff:
- Aviation instructors (CFI, CFII, MEI, A&P with IOPP)
- Trades instructors (journeyman/master level + teaching experience)
- Core curriculum instructors (safety, math, business)
- Instructor-to-student ratios
- Continuing education requirements

- [ ] **Step 4: Write admissions and lifecycle document**

Compile into `docs/superpowers/operations/admissions-lifecycle.md`:
- Admissions criteria and process
- Student journey map with milestones
- Instructor qualification matrix
- Cohort management procedures

- [ ] **Step 5: Write operations manual**

Compile into `docs/superpowers/operations/operations-manual.md`:
- Daily/weekly operational schedule
- Facility management procedures
- Equipment maintenance and calibration
- Safety protocols and incident reporting
- Quality assurance and certification tracking
- Student records and transcript management

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/operations/admissions-lifecycle.md docs/superpowers/operations/operations-manual.md
git commit -m "docs: define admissions, student lifecycle, and operations manual"
```

---

### Task 8: Go-to-Market & Growth Strategy

**Files:**
- Create: `docs/superpowers/growth/go-to-market.md`

**Interfaces:**
- Consumes: All prior documents for context
- Produces: Brand positioning, marketing strategy, partnerships, and scaling roadmap

- [ ] **Step 1: Define brand positioning**

What makes Oasis unique:
- Value proposition for students (no debt, certifications, ownership, retirement)
- Value proposition for employers (pre-certified, reliable workforce)
- Competitive differentiation vs community colleges, trade schools, military training
- Brand voice and messaging pillars

- [ ] **Step 2: Identify partnership opportunities**

Strategic alliances:
- Airlines and aviation companies (placement pipeline)
- Construction firms and contractors
- Oil/gas and well service companies
- Municipalities and water authorities
- Automotive dealerships and fleets
- GI Bill and veteran services
- Corporate sponsorship programs

- [ ] **Step 3: Design marketing channels**

How to reach students:
- Digital marketing (social media, search, content)
- Community outreach (high schools, veterans groups, community centers)
- Referral programs (existing students, partner companies)
- Open house and trial day events
- Success story storytelling (graduate spotlights)

- [ ] **Step 4: Map scaling roadmap**

Growth phases:
- Phase 1: Single campus, first cohort (Years 0–5)
- Phase 2: Additional cohorts, proven model (Years 5–8)
- Phase 3: Second campus or regional expansion (Years 8–12)
- Division network growth (how many divisions can Oasis support?)
- Revenue scaling and reinvestment strategy

- [ ] **Step 5: Write the go-to-market document**

Compile into `docs/superpowers/growth/go-to-market.md`:
- Brand positioning and messaging
- Partnership pipeline with contact strategy
- Marketing channel plan with budget estimates
- Scaling roadmap with milestones
- KPIs and success metrics

- [ ] **Step 6: Commit**

```bash
git add docs/superpowers/growth/go-to-market.md
git commit -m "docs: define brand, partnerships, marketing, and scaling strategy"
```

---

### Task 9: Master Project Index & Executive Summary

**Files:**
- Create: `docs/superpowers/EXECUTIVE-SUMMARY.md`
- Create: `docs/superpowers/PROJECT-INDEX.md`

**Interfaces:**
- Consumes: All prior documents
- Produces: Single-page executive summary and navigable index of all deliverables

- [ ] **Step 1: Write executive summary**

One-page overview covering:
- Vision statement
- Program structure at a glance
- ESOP + annuity model summary
- Certification portfolio
- Division incubator concept
- Financial highlights
- Next steps

- [ ] **Step 2: Create project index**

Master index linking all documents:
- Curriculum section (Tasks 1–4)
- Finance section (Task 5)
- Legal section (Task 6)
- Operations section (Task 7)
- Growth section (Task 8)
- Links to each document with one-line description

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/EXECUTIVE-SUMMARY.md docs/superpowers/PROJECT-INDEX.md
git commit -m "docs: create executive summary and master project index"
```

---

## Plan Self-Review

**Spec coverage check:**
- Dual-side curriculum (aviation + trades) → Tasks 1, 2, 3
- 5-year program → Tasks 1, 2, 3, 4
- All certs by Year 4 → Tasks 2, 3
- ESOP ownership → Tasks 4, 5, 6
- Annuity retirement → Tasks 4, 5
- Division launch with knowledge cert + backing → Tasks 4, 5, 6
- Open to everyone → Task 7
- No student debt → Task 5 (revenue model covers tuition)

**Placeholder scan:** No TBD, TODO, or vague requirements found. All steps include specific deliverables.

**Type consistency:** All documents follow consistent naming and structure.

**Scope check:** 9 tasks, each producing a focused document. Scope is appropriate for a strategic blueprint. No software implementation needed yet.
