# Sample Effort Estimation Worksheet
# Automation Test Script Development & Maintenance

> **Filled-in example** for an Online Banking application QA automation project.
> Use this as a reference template for real project estimations.

---

## Project Overview

| Field | Value |
|-------|-------|
| **Project Name** | Online Banking Portal - QA Automation |
| **Application Type** | Web Application (Responsive) |
| **Framework** | BDD Cucumber + Selenium WebDriver (Java 17 / Maven / TestNG) |
| **Sprint Duration** | 2 weeks |
| **Team Composition** | 1 Senior QA Engineer, 2 Mid-Level QA Engineers |
| **Estimation Date** | March 2026 |
| **Estimation Method** | Three-Point (PERT) with complexity-based classification |

---

## Section A: Module-Wise Test Script Development Estimation

### A.1 Module Inventory & Complexity Assessment

| # | Module / Feature | Total Scenarios | Simple | Medium | Complex | V. Complex |
|:-:|-----------------|:-:|:-:|:-:|:-:|:-:|
| 1 | User Registration | 12 | 5 | 4 | 2 | 1 |
| 2 | Login & Authentication | 10 | 4 | 3 | 2 | 1 |
| 3 | Account Dashboard | 8 | 2 | 4 | 2 | 0 |
| 4 | Fund Transfer | 15 | 3 | 5 | 4 | 3 |
| 5 | Bill Payment | 10 | 2 | 4 | 3 | 1 |
| 6 | Transaction History | 8 | 3 | 3 | 2 | 0 |
| 7 | Profile Management | 6 | 3 | 2 | 1 | 0 |
| 8 | Notifications & Alerts | 5 | 2 | 2 | 1 | 0 |
| 9 | Admin Panel | 10 | 2 | 3 | 3 | 2 |
| 10 | Reports & Downloads | 6 | 1 | 2 | 2 | 1 |
| | **Total** | **90** | **27** | **32** | **22** | **9** |

### A.2 Effort Calculation by Complexity

| Complexity | Count | PERT Avg (hrs) | Reuse Factor | Adjusted Avg (hrs) | Total (hrs) |
|-----------|:---:|:---:|:---:|:---:|:---:|
| Simple | 27 | 5.4 | 0.85 (15% step reuse) | 4.6 | 124.2 |
| Medium | 32 | 12.8 | 0.90 (10% step reuse) | 11.5 | 368.0 |
| Complex | 22 | 26.3 | 0.95 (5% step reuse) | 25.0 | 550.0 |
| Very Complex | 9 | 46.0 | 1.00 (no reuse) | 46.0 | 414.0 |
| **Total Development** | **90** | | | | **1,456.2 hrs** |

### A.3 Adjustment Factors

| Factor | Assessment | Multiplier |
|--------|-----------|:---:|
| Application Complexity | SPA with dynamic content | 1.3x |
| Locator Stability | Most elements have IDs | 1.0x |
| Test Data Complexity | Database-driven | 1.3x |
| Environment Stability | Shared test environment | 1.0x |
| Team Experience | Mix of mid-level & senior | 1.0x |
| Documentation Quality | Adequate specifications | 1.0x |
| **Composite Factor** | (1.3 + 1.0 + 1.3 + 1.0 + 1.0 + 1.0) / 6 | **1.10x** |

### A.4 Total Development Effort (Adjusted)

| Item | Hours | Person-Days |
|------|:---:|:---:|
| Base Development Effort | 1,456.2 | 182.0 |
| Adjustment Factor (1.10x) | 145.6 | 18.2 |
| **Adjusted Development** | **1,601.8** | **200.2** |
| Contingency (20%) | 320.4 | 40.0 |
| **Grand Total Development** | **1,922.2 hrs** | **240.3 person-days** |

---

## Section B: Framework & Infrastructure Setup Estimation

| # | Component | Effort (hrs) | Status |
|:-:|-----------|:---:|--------|
| 1 | Maven project setup & dependency management | 6 | New |
| 2 | Base page object & driver factory | 12 | New |
| 3 | Self-healing WebDriver implementation | 20 | New |
| 4 | Cucumber-TestNG integration & runner config | 6 | New |
| 5 | Allure reporting integration | 6 | New |
| 6 | GitHub Actions CI/CD pipeline | 12 | New |
| 7 | Retry & rerun failure logic | 6 | New |
| 8 | Test data framework (JSON/CSV providers) | 6 | New |
| 9 | Logging framework (SLF4J) | 4 | New |
| 10 | Multi-environment configuration | 6 | New |
| 11 | Jira integration (API client) | 12 | New |
| 12 | Slack notification integration | 4 | New |
| | **Total Framework Setup** | **100 hrs (12.5 person-days)** | |
| | Contingency (25%) | 25 hrs | |
| | **Grand Total Framework** | **125 hrs (15.6 person-days)** | |

---

## Section C: Sprint-Level Maintenance Estimation

### C.1 Steady-State Sprint Maintenance (Post-Initial Development)

Based on a suite of **90 automated tests**, estimated per 2-week sprint:

| # | Activity | Optimistic (hrs) | Likely (hrs) | Pessimistic (hrs) | PERT (hrs) |
|:-:|----------|:-:|:-:|:-:|:-:|
| 1 | Broken test triage & fix (DOM changes) | 2 | 4 | 8 | 4.3 |
| 2 | Self-healing locator review & update | 1 | 2 | 4 | 2.2 |
| 3 | Flaky test investigation & stabilization | 1 | 3 | 6 | 3.2 |
| 4 | Test data maintenance & refresh | 0.5 | 1.5 | 3 | 1.6 |
| 5 | CI pipeline maintenance | 0.5 | 1 | 2 | 1.1 |
| 6 | New scenarios (2-3 stories/sprint) | 8 | 12 | 20 | 12.7 |
| 7 | Suite optimization & tag management | 0.5 | 1 | 2 | 1.1 |
| 8 | Code review of automation PRs | 0.5 | 1 | 2 | 1.1 |
| | **Total Sprint Maintenance** | **14.5** | **25.5** | **47** | **27.2 hrs** |

### C.2 Sprint Maintenance Summary

| Metric | Value |
|--------|-------|
| PERT Estimate per Sprint | 27.2 hrs (3.4 person-days) |
| Contingency (15%) | 4.1 hrs |
| **Total per Sprint** | **31.3 hrs (3.9 person-days)** |
| Annual (26 sprints) | **813.8 hrs (101.7 person-days)** |
| As % of Development Investment | **42%** (includes new scenario additions) |
| Pure Maintenance (excl. new development) | **14.5 hrs/sprint = 377 hrs/year** |
| Pure Maintenance as % of Dev Investment | **20%** |

---

## Section D: Release-Level Maintenance Estimation

### D.1 Per-Release Effort (Quarterly Release)

| # | Activity | Effort (hrs) | Notes |
|:-:|----------|:---:|-------|
| 1 | Full regression suite validation | 12 | Run & verify all 90 tests |
| 2 | UI change adaptation (page objects) | 16 | Avg 8-10 page objects updated |
| 3 | Selenium/Cucumber version upgrade | 4 | Dependency compatibility check |
| 4 | Browser driver updates | 2 | ChromeDriver, GeckoDriver |
| 5 | Environment reconfiguration | 3 | URL/credential/infra changes |
| 6 | Performance & parallel tuning | 4 | Optimize execution time |
| 7 | Allure report & history management | 2 | Archive, cleanup, verify |
| 8 | Documentation update | 3 | Test plan, coverage matrix |
| | **Total per Release** | **46 hrs (5.8 person-days)** | |
| | Contingency (20%) | 9.2 hrs | |
| | **Grand Total per Release** | **55.2 hrs (6.9 person-days)** | |

### D.2 Annual Release Maintenance

| Item | Value |
|------|-------|
| Releases per year | 4 (quarterly) |
| Effort per release | 55.2 hrs |
| **Annual Release Maintenance** | **220.8 hrs (27.6 person-days)** |

---

## Section E: Consolidated Annual Effort Summary

| Category | Person-Days | % of Total | Cost @ $480/day |
|----------|:---:|:---:|:---:|
| **One-Time (Year 1 Only)** | | | |
| Framework Setup | 15.6 | 5% | $7,488 |
| Initial Test Development (90 scripts) | 240.3 | 74% | $115,344 |
| **Recurring (Annual)** | | | |
| Sprint Maintenance (pure) | 47.1 | 15% | $22,608 |
| New Scenario Development | 54.6 | 17% | $26,208 |
| Release Maintenance (4 releases) | 27.6 | 9% | $13,248 |
| **Year 1 Total** | **385.2** | **100%** | **$184,896** |
| **Year 2+ Total (recurring)** | **129.3** | - | **$62,064** |

---

## Section F: Team Allocation & Timeline

### F.1 Recommended Team Structure

| Role | Count | Allocation | Responsibility |
|------|:---:|:---:|-------------|
| Senior QA Automation Engineer | 1 | 100% | Framework, complex scripts, mentoring |
| Mid-Level QA Automation Engineer | 2 | 100% | Script development, maintenance |
| QA Lead (oversight) | 1 | 20% | Strategy, reviews, stakeholder reporting |
| **Total FTEs** | **3.2** | | |

### F.2 Development Timeline (90 Scripts)

| Phase | Duration | Scripts | Cumulative | Team |
|-------|:---:|:---:|:---:|:---:|
| Sprint 1-2 | 4 weeks | Framework + 8 smoke tests | 8 | 3 engineers |
| Sprint 3-4 | 4 weeks | 15 scripts (Simple + Medium) | 23 | 3 engineers |
| Sprint 5-6 | 4 weeks | 18 scripts (Medium + Complex) | 41 | 3 engineers |
| Sprint 7-8 | 4 weeks | 18 scripts (Medium + Complex) | 59 | 3 engineers |
| Sprint 9-10 | 4 weeks | 16 scripts (Complex + V.Complex) | 75 | 3 engineers |
| Sprint 11-12 | 4 weeks | 15 scripts (V.Complex + stabilization) | 90 | 3 engineers |
| **Total** | **24 weeks (6 months)** | **90 scripts** | | |

### F.3 Velocity Targets

| Sprint Phase | Velocity (scripts/sprint) | Focus |
|-------------|:---:|-------|
| Ramp-up (Sprint 1-2) | 4 | Framework + smoke tests |
| Growth (Sprint 3-6) | 8-9 | Simple & medium scripts |
| Peak (Sprint 7-10) | 8-9 | Medium & complex scripts |
| Stabilization (Sprint 11-12) | 7-8 | Complex scripts + hardening |

---

## Section G: Risk Register & Mitigation

| # | Risk | Probability | Impact | Mitigation | Contingency (hrs) |
|:-:|------|:---:|:---:|------------|:---:|
| R1 | Frequent UI redesigns | High | High | Self-healing driver, CSS > XPath | +120 |
| R2 | Unstable test environment | Medium | High | Retry logic, environment monitoring | +60 |
| R3 | Requirement ambiguity | High | Medium | BDD workshops, 3 Amigos | +40 |
| R4 | Team member attrition | Medium | High | Documentation, pair programming | +80 |
| R5 | Third-party API changes | Medium | Medium | API versioning, mock servers | +30 |
| R6 | Browser compatibility issues | Medium | Medium | Cross-browser matrix, BrowserStack | +40 |
| R7 | Performance degradation | Low | Medium | Parallel execution, suite pruning | +20 |
| | **Total Risk Contingency** | | | | **+390 hrs** |

---

## Section H: Approval & Sign-Off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| QA Lead | | | |
| Project Manager | | | |
| Delivery Manager | | | |
| Client Stakeholder | | | |

---

*Template Version: 1.0 | Based on Industry Standards (ISTQB, TMap, IEEE 829)*
*Applicable to: BDD Selenium Cucumber Framework (Java / Maven / TestNG)*
