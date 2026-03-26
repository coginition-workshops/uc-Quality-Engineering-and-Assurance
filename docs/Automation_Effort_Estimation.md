# Automation Script Development & Maintenance Effort Estimation

> **Industry-Standard Reference Guide**
> Aligned with ISTQB, TMap, IEEE 829, and Agile QA estimation best practices.
> Tailored for BDD Selenium Cucumber frameworks (Java / Maven / TestNG).

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Estimation Methodology](#2-estimation-methodology)
3. [Automation Script Development Effort](#3-automation-script-development-effort)
4. [Framework Setup & Infrastructure Effort](#4-framework-setup--infrastructure-effort)
5. [Maintenance Effort Estimation](#5-maintenance-effort-estimation)
6. [Effort Estimation Templates](#6-effort-estimation-templates)
7. [Industry Benchmarks & Ratios](#7-industry-benchmarks--ratios)
8. [ROI Calculation Model](#8-roi-calculation-model)
9. [Risk Factors & Contingency](#9-risk-factors--contingency)
10. [Appendix: Sample Estimation Worksheets](#10-appendix-sample-estimation-worksheets)

---

## 1. Executive Summary

This document provides industry-standard effort estimation templates and guidelines for:

- **Development** of new automation test scripts (BDD Cucumber + Selenium WebDriver)
- **Maintenance** of existing automation scripts across sprints and releases
- **Framework enhancements** including self-healing, retry logic, and CI/CD integration

All estimates use **person-hours (ph)** as the base unit and follow a **three-point estimation** approach (Optimistic, Most Likely, Pessimistic) to account for uncertainty.

### Key Industry Ratios (Reference)

| Metric | Industry Standard |
|--------|------------------|
| Automation-to-Manual Ratio (initial) | 3:1 to 5:1 (first-time automation takes 3-5x manual effort) |
| Automation-to-Manual Ratio (reuse) | 0.1:1 (execution cost drops to ~10% of manual after automation) |
| Maintenance Overhead | 20-40% of initial development effort per release cycle |
| Framework ROI Break-even | 3-6 test execution cycles |
| Optimal Automation Coverage | 60-80% of regression suite |
| Defect Escape Rate (with automation) | Reduced by 40-60% vs. manual-only |

---

## 2. Estimation Methodology

### 2.1 Three-Point Estimation (PERT)

All effort estimates use the **PERT formula**:

```
Expected Effort = (Optimistic + 4 x Most Likely + Pessimistic) / 6
Standard Deviation = (Pessimistic - Optimistic) / 6
```

### 2.2 Complexity Classification

Each automation script is classified by complexity:

| Complexity | Description | Examples |
|-----------|-------------|----------|
| **Simple** | Single page, <5 steps, no data-driven, basic assertions | Login, static page validation, simple form submit |
| **Medium** | 2-3 pages, 5-10 steps, some data-driven, moderate assertions | User registration, search & filter, basic CRUD |
| **Complex** | 3+ pages, 10+ steps, data-driven, complex assertions/waits | End-to-end checkout, multi-step wizard, file upload/download |
| **Very Complex** | Cross-system, API + UI, dynamic content, iframes, shadow DOM | Payment gateway integration, SSO flow, real-time dashboards |

### 2.3 Estimation Factors

The following factors influence effort and should be applied as multipliers:

| Factor | Low (0.8x) | Normal (1.0x) | High (1.3x) | Very High (1.5x) |
|--------|-----------|---------------|-------------|-----------------|
| Application Complexity | Static pages | Standard web app | SPA with dynamic content | Micro-frontends, iframes |
| Locator Stability | Stable IDs on all elements | Most elements have IDs | Frequent DOM changes | No stable identifiers |
| Test Data Complexity | Hardcoded data | CSV/JSON data files | Database-driven | External API-dependent |
| Environment Stability | Dedicated test env | Shared test env | Unstable test env | No test env (prod-like) |
| Team Experience | Expert (3+ yrs) | Intermediate (1-3 yrs) | Junior (<1 yr) | New to framework |
| Documentation Quality | Comprehensive specs | Adequate specs | Partial specs | No specs / verbal only |

---

## 3. Automation Script Development Effort

### 3.1 Per-Script Development Breakdown

#### 3.1.1 Simple Test Script

| Activity | Optimistic (hrs) | Most Likely (hrs) | Pessimistic (hrs) | PERT Estimate (hrs) |
|----------|:-:|:-:|:-:|:-:|
| Requirement/Story Analysis | 0.25 | 0.5 | 1.0 | 0.54 |
| Feature File (Gherkin) Authoring | 0.25 | 0.5 | 1.0 | 0.54 |
| Page Object Creation/Update | 0.5 | 1.0 | 2.0 | 1.08 |
| Step Definition Implementation | 0.5 | 1.0 | 2.0 | 1.08 |
| Test Data Setup | 0.25 | 0.5 | 1.0 | 0.54 |
| Local Execution & Debugging | 0.5 | 1.0 | 2.0 | 1.08 |
| Code Review & Rework | 0.25 | 0.5 | 1.0 | 0.54 |
| **Total** | **2.5** | **5.0** | **10.0** | **5.42** |

#### 3.1.2 Medium Test Script

| Activity | Optimistic (hrs) | Most Likely (hrs) | Pessimistic (hrs) | PERT Estimate (hrs) |
|----------|:-:|:-:|:-:|:-:|
| Requirement/Story Analysis | 0.5 | 1.0 | 2.0 | 1.08 |
| Feature File (Gherkin) Authoring | 0.5 | 1.0 | 2.0 | 1.08 |
| Page Object Creation/Update | 1.0 | 2.0 | 4.0 | 2.17 |
| Step Definition Implementation | 1.5 | 3.0 | 5.0 | 3.08 |
| Test Data Setup (incl. Scenario Outline) | 0.5 | 1.0 | 2.0 | 1.08 |
| Utility/Helper Methods | 0.5 | 1.0 | 2.0 | 1.08 |
| Local Execution & Debugging | 1.0 | 2.0 | 4.0 | 2.17 |
| Code Review & Rework | 0.5 | 1.0 | 2.0 | 1.08 |
| **Total** | **6.0** | **12.0** | **23.0** | **12.83** |

#### 3.1.3 Complex Test Script

| Activity | Optimistic (hrs) | Most Likely (hrs) | Pessimistic (hrs) | PERT Estimate (hrs) |
|----------|:-:|:-:|:-:|:-:|
| Requirement/Story Analysis | 1.0 | 2.0 | 3.0 | 2.00 |
| Feature File (Gherkin) Authoring | 1.0 | 2.0 | 4.0 | 2.17 |
| Page Object Creation/Update | 2.0 | 4.0 | 8.0 | 4.33 |
| Step Definition Implementation | 3.0 | 6.0 | 10.0 | 6.17 |
| Test Data Setup (Data-Driven) | 1.0 | 2.0 | 4.0 | 2.17 |
| Utility/Helper Methods | 1.0 | 2.0 | 3.0 | 2.00 |
| Cross-browser/Device Considerations | 0.5 | 1.0 | 2.0 | 1.08 |
| Local Execution & Debugging | 2.0 | 4.0 | 8.0 | 4.33 |
| Code Review & Rework | 1.0 | 2.0 | 3.0 | 2.00 |
| **Total** | **12.5** | **25.0** | **45.0** | **26.25** |

#### 3.1.4 Very Complex Test Script

| Activity | Optimistic (hrs) | Most Likely (hrs) | Pessimistic (hrs) | PERT Estimate (hrs) |
|----------|:-:|:-:|:-:|:-:|
| Requirement/Story Analysis | 2.0 | 3.0 | 5.0 | 3.17 |
| Feature File (Gherkin) Authoring | 1.5 | 3.0 | 5.0 | 3.08 |
| Page Object Creation/Update | 4.0 | 8.0 | 12.0 | 8.00 |
| Step Definition Implementation | 5.0 | 10.0 | 16.0 | 10.17 |
| Test Data Setup (Complex/External) | 2.0 | 4.0 | 6.0 | 4.00 |
| Utility/Helper/Integration Methods | 2.0 | 4.0 | 6.0 | 4.00 |
| Cross-browser/Cross-platform Testing | 1.0 | 2.0 | 4.0 | 2.17 |
| API Integration / Mock Setup | 1.0 | 2.0 | 4.0 | 2.17 |
| Local Execution & Debugging | 3.0 | 6.0 | 10.0 | 6.17 |
| Code Review & Rework | 1.5 | 3.0 | 5.0 | 3.08 |
| **Total** | **23.0** | **45.0** | **73.0** | **46.00** |

### 3.2 Summary: Development Effort per Script

| Complexity | PERT Estimate (hrs) | Typical Range (hrs) |
|-----------|:---:|:---:|
| Simple | 5.4 | 3 - 10 |
| Medium | 12.8 | 6 - 23 |
| Complex | 26.3 | 13 - 45 |
| Very Complex | 46.0 | 23 - 73 |

---

## 4. Framework Setup & Infrastructure Effort

### 4.1 One-Time Framework Setup

| Component | Effort (hrs) | Notes |
|-----------|:---:|-------|
| Project scaffolding (Maven, dependencies) | 4 - 8 | POM setup, plugin configuration |
| Base page object & driver factory | 8 - 16 | WebDriver management, browser config |
| Self-healing driver implementation | 16 - 24 | DOM similarity matching, locator store |
| BDD framework wiring (Cucumber + TestNG) | 4 - 8 | Runner config, hooks, tag management |
| Reporting setup (Allure) | 4 - 8 | Allure integration, screenshot on failure |
| CI/CD pipeline (GitHub Actions) | 8 - 16 | Workflow YAML, matrix config, artifacts |
| Retry/Rerun logic | 4 - 8 | Failure categorization, exponential backoff |
| Test data framework | 4 - 8 | Data providers, synthetic data generation |
| Logging & configuration management | 4 - 8 | Log4j/SLF4J, externalized config |
| Environment/profile management | 4 - 8 | Multi-env support (dev, staging, prod) |
| **Total Framework Setup** | **60 - 112** | **One-time investment** |

### 4.2 CI/CD Pipeline Setup

| Activity | Effort (hrs) |
|----------|:---:|
| GitHub Actions workflow creation | 4 - 8 |
| Smoke/Regression/Rerun stage configuration | 4 - 8 |
| Allure report publishing (gh-pages) | 2 - 4 |
| Failure analysis & issue creation automation | 4 - 8 |
| Slack/Teams notification integration | 2 - 4 |
| Cross-browser matrix configuration | 2 - 4 |
| Jira integration (status transitions, bug creation) | 8 - 16 |
| **Total CI/CD Setup** | **26 - 52** |

---

## 5. Maintenance Effort Estimation

### 5.1 Industry Standard: Maintenance Ratios

| Maintenance Category | % of Initial Dev Effort per Release | Frequency |
|---------------------|:---:|-----------|
| Locator updates (DOM changes) | 10 - 15% | Every sprint |
| Test data refresh | 5 - 10% | Every sprint |
| New feature accommodation | 15 - 25% | Every release |
| Framework/dependency upgrades | 5 - 10% | Quarterly |
| Flaky test stabilization | 5 - 15% | Ongoing |
| Environment/config changes | 3 - 5% | As needed |
| **Total Maintenance per Release** | **20 - 40%** | **Per release cycle** |

### 5.2 Per-Sprint Maintenance Breakdown

Assuming a **2-week sprint** with an existing suite of ~100 automated test scripts:

| Activity | Effort per Sprint (hrs) | Notes |
|----------|:---:|-------|
| Broken test triage & fix | 4 - 8 | DOM changes, timing issues |
| Locator healing review & update | 2 - 4 | Review self-healing logs, update locator store |
| Flaky test investigation | 2 - 6 | Identify root cause, add explicit waits/retries |
| Test data maintenance | 1 - 3 | Refresh expired data, add new data sets |
| Pipeline/CI maintenance | 1 - 2 | Config updates, dependency bumps |
| New scenario additions (per story) | 4 - 12 | Based on sprint scope (2-4 new stories) |
| Test suite optimization | 1 - 3 | Parallel execution tuning, tag management |
| Code review (automation PRs) | 1 - 2 | Peer review of new/modified scripts |
| **Total per Sprint** | **16 - 40** | **~2 - 5 person-days per sprint** |

### 5.3 Per-Release Maintenance Breakdown

Assuming a **quarterly release** with ~200 automated tests:

| Activity | Effort per Release (hrs) | Notes |
|----------|:---:|-------|
| Regression suite review & update | 8 - 16 | Validate all tests against new build |
| Major UI change adaptation | 8 - 24 | Page object refactoring, locator overhaul |
| Framework dependency upgrade | 4 - 8 | Selenium, Cucumber, driver versions |
| Browser compatibility update | 2 - 4 | New browser versions, driver updates |
| Test environment reconfiguration | 2 - 4 | URL, credential, or infra changes |
| Performance/stability tuning | 4 - 8 | Timeout adjustments, parallel config |
| Documentation update | 2 - 4 | Test plan, coverage mapping |
| Allure report history cleanup | 1 - 2 | Archive old reports, optimize storage |
| **Total per Release** | **31 - 70** | **~4 - 9 person-days per release** |

### 5.4 Annual Maintenance Budget (Industry Benchmark)

| Suite Size | Annual Maintenance (person-days) | % of Original Investment |
|-----------|:---:|:---:|
| Small (50 scripts) | 30 - 60 | 25 - 35% |
| Medium (100-200 scripts) | 60 - 120 | 20 - 30% |
| Large (200-500 scripts) | 100 - 250 | 15 - 25% |
| Enterprise (500+ scripts) | 200 - 500 | 12 - 20% |

> **Note:** The percentage decreases at scale due to framework maturity, reusable components, and self-healing capabilities reducing per-script maintenance overhead.

---

## 6. Effort Estimation Templates

### 6.1 Template: Individual Test Script Estimation

```
+-----------------------------------------------------------------------+
| TEST SCRIPT EFFORT ESTIMATION                                         |
+-----------------------------------------------------------------------+
| Project:          ___________________                                 |
| JIRA Story:       ___________________                                 |
| Feature:          ___________________                                 |
| Estimated By:     ___________________                                 |
| Date:             ___________________                                 |
| Complexity:       [ ] Simple  [ ] Medium  [ ] Complex  [ ] V.Complex  |
+-----------------------------------------------------------------------+
| ACTIVITY                    | OPT (h) | LIKELY (h) | PESS (h) | PERT |
+-----------------------------+---------+------------+----------+------+
| Requirement Analysis        |         |            |          |      |
| Feature File Authoring      |         |            |          |      |
| Page Object Development     |         |            |          |      |
| Step Definition Coding      |         |            |          |      |
| Test Data Setup             |         |            |          |      |
| Utility Methods             |         |            |          |      |
| Execution & Debugging       |         |            |          |      |
| Code Review & Rework        |         |            |          |      |
+-----------------------------+---------+------------+----------+------+
| SUBTOTAL                    |         |            |          |      |
| Complexity Factor (x)       |                                        |
| Environment Factor (x)      |                                        |
| Experience Factor (x)       |                                        |
+-----------------------------------------------------------------------+
| TOTAL ESTIMATED EFFORT      |                              _____ hrs |
| Contingency (15-25%)        |                              _____ hrs |
| FINAL ESTIMATE              |                              _____ hrs |
+-----------------------------------------------------------------------+
```

### 6.2 Template: Sprint Automation Estimation

```
+-----------------------------------------------------------------------+
| SPRINT AUTOMATION EFFORT ESTIMATION                                   |
+-----------------------------------------------------------------------+
| Sprint:           ___________________                                 |
| Sprint Duration:  _____ weeks                                         |
| Team Size:        _____ QA automation engineers                       |
| Available Capacity: _____ person-hours                                |
+-----------------------------------------------------------------------+
| CATEGORY                          | SCRIPTS | AVG HRS | TOTAL HRS    |
+-----------------------------------+---------+---------+--------------+
| NEW SCRIPTS                                                           |
|   Simple scripts                  |         |   5.4   |              |
|   Medium scripts                  |         |  12.8   |              |
|   Complex scripts                 |         |  26.3   |              |
|   Very Complex scripts            |         |  46.0   |              |
+-----------------------------------+---------+---------+--------------+
| MAINTENANCE                                                           |
|   Broken test fixes               |    -    |    -    |              |
|   Locator updates                 |    -    |    -    |              |
|   Flaky test stabilization        |    -    |    -    |              |
|   Test data refresh               |    -    |    -    |              |
|   Pipeline maintenance            |    -    |    -    |              |
+-----------------------------------+---------+---------+--------------+
| TOTAL NEW DEVELOPMENT             |         |         |              |
| TOTAL MAINTENANCE                 |         |         |              |
| CONTINGENCY (20%)                 |         |         |              |
+-----------------------------------+---------+---------+--------------+
| GRAND TOTAL                       |         |         |         hrs  |
| Utilization (vs Capacity)         |         |         |          %   |
+-----------------------------------------------------------------------+
```

### 6.3 Template: Release Automation Estimation

```
+-----------------------------------------------------------------------+
| RELEASE AUTOMATION EFFORT ESTIMATION                                  |
+-----------------------------------------------------------------------+
| Release:          ___________________                                 |
| Duration:         _____ sprints (_____ weeks)                         |
| Team Size:        _____ QA automation engineers                       |
+-----------------------------------------------------------------------+
| PHASE                              | EFFORT (person-days) | % TOTAL  |
+------------------------------------+----------------------+----------+
| Test Strategy & Planning           |                      |          |
| Framework Enhancements             |                      |          |
| New Test Development               |                      |          |
| Regression Suite Maintenance       |                      |          |
| CI/CD Pipeline Updates             |                      |          |
| Cross-browser Testing              |                      |          |
| Performance Optimization           |                      |          |
| Defect Analysis & Reporting        |                      |          |
| Documentation & Knowledge Transfer |                      |          |
| Contingency (15-25%)               |                      |          |
+------------------------------------+----------------------+----------+
| TOTAL RELEASE EFFORT               |                      | 100%     |
+-----------------------------------------------------------------------+
```

---

## 7. Industry Benchmarks & Ratios

### 7.1 Effort Distribution (Industry Standard)

| Phase | % of Total Automation Effort |
|-------|:---:|
| Framework Design & Setup | 15 - 20% |
| Test Script Development | 40 - 50% |
| Test Data Management | 5 - 10% |
| Execution & Debugging | 10 - 15% |
| Maintenance & Enhancement | 15 - 25% |
| Reporting & Analysis | 5 - 10% |

### 7.2 Automation Feasibility Assessment

Before automating, assess each test case:

| Criteria | Weight | Score (1-5) |
|----------|:---:|:---:|
| Frequency of execution | 25% | |
| Stability of functionality | 20% | |
| Complexity of automation | 20% | |
| Business criticality | 15% | |
| Data-driven potential | 10% | |
| Cross-browser/platform need | 10% | |
| **Automation Priority Score** | **100%** | **Weighted Total** |

**Decision Matrix:**
- Score >= 4.0: **Must Automate** (Priority 1)
- Score 3.0 - 3.9: **Should Automate** (Priority 2)
- Score 2.0 - 2.9: **Consider Automating** (Priority 3)
- Score < 2.0: **Keep Manual** (Not recommended for automation)

### 7.3 Productivity Benchmarks

| Metric | Junior Engineer | Mid-Level Engineer | Senior Engineer |
|--------|:---:|:---:|:---:|
| Simple scripts per sprint | 3 - 4 | 5 - 7 | 8 - 10 |
| Medium scripts per sprint | 1 - 2 | 3 - 4 | 4 - 6 |
| Complex scripts per sprint | 0 - 1 | 1 - 2 | 2 - 3 |
| Maintenance capacity (scripts) | 20 - 30 | 40 - 60 | 60 - 100 |
| Bug fix turnaround (hrs) | 4 - 8 | 2 - 4 | 1 - 2 |

### 7.4 Key Performance Indicators (KPIs)

| KPI | Target | Industry Average |
|-----|--------|-----------------|
| Test Automation Coverage | >= 70% | 50 - 60% |
| Test Pass Rate | >= 95% | 85 - 90% |
| Flaky Test Rate | <= 3% | 5 - 10% |
| Average Script Development Time | Per complexity tier | See Section 3.2 |
| Maintenance-to-Development Ratio | <= 30% | 25 - 40% |
| CI Pipeline Execution Time | <= 30 min (smoke) | 15 - 45 min |
| Defect Detection Rate | >= 80% of critical defects | 60 - 70% |
| Mean Time to Fix Broken Test | <= 4 hrs | 4 - 8 hrs |
| Reusable Step Definition Rate | >= 60% | 40 - 50% |
| Self-Healing Success Rate | >= 70% | N/A (emerging practice) |

---

## 8. ROI Calculation Model

### 8.1 Cost-Benefit Formula

```
ROI (%) = ((Benefits - Costs) / Costs) x 100

Where:
  Benefits = (Manual Execution Cost x Number of Cycles) - Automation Execution Cost
  Costs    = Development Cost + Maintenance Cost + Infrastructure Cost
```

### 8.2 Sample ROI Calculation

| Parameter | Value |
|-----------|-------|
| Number of test cases | 200 |
| Average manual execution time per test | 15 min |
| Manual execution cost per hour | $50 |
| Number of regression cycles per year | 24 (bi-weekly) |
| Average automation development time per test | 12 hrs (medium complexity) |
| Automation engineer cost per hour | $60 |
| Annual maintenance (% of development) | 25% |
| Automated execution time per test | 2 min |
| CI infrastructure cost per year | $5,000 |

**Calculation:**

| Item | Amount |
|------|--------|
| **Annual Manual Testing Cost** | |
| 200 tests x 15 min x 24 cycles = 1,200 hrs | $60,000 |
| **Year 1 Automation Cost** | |
| Development: 200 tests x 12 hrs x $60 | $144,000 |
| Maintenance (25%): | $36,000 |
| Infrastructure: | $5,000 |
| Execution: 200 tests x 2 min x 24 cycles = 160 hrs x $10 | $1,600 |
| **Total Year 1 Cost** | **$186,600** |
| **Year 1 ROI** | **-68%** (investment year) |
| | |
| **Year 2+ Automation Cost (annual)** | |
| Maintenance: | $36,000 |
| Infrastructure: | $5,000 |
| Execution: | $1,600 |
| **Total Year 2+ Cost** | **$42,600** |
| **Year 2 ROI** | **41%** |
| **Year 3 Cumulative ROI** | **116%** |
| **Break-even Point** | **~15 months** |

### 8.3 Break-Even Chart (Conceptual)

```
Cost ($)
  ^
  |   Manual ___________________________________________
  |         /                                      /
  |        /    Automation  ______________________/
  |       /               /
  |      /              /
  |     /             /
  |    /            /
  |   /  ____-----'     <-- Break-even point (~15 months / ~8 cycles)
  |  / -'
  | /'
  |/
  +--------------------------------------------------------> Time
  0     6mo    12mo    18mo    24mo    30mo    36mo
```

---

## 9. Risk Factors & Contingency

### 9.1 Common Risk Factors

| Risk | Impact | Probability | Mitigation | Effort Impact |
|------|--------|:-----------:|------------|:---:|
| Frequent UI changes | High | High | Self-healing driver, stable locators | +20-30% |
| Unstable test environment | High | Medium | Environment monitoring, retry logic | +15-25% |
| Incomplete requirements | Medium | High | BDD collaboration, 3 Amigos sessions | +10-20% |
| Third-party dependency issues | Medium | Medium | Dependency pinning, fallback strategies | +10-15% |
| Team skill gaps | High | Medium | Training, pair programming, code reviews | +20-40% |
| Scope creep | High | High | Sprint capacity planning, backlog grooming | +15-30% |
| Flaky tests | Medium | High | Root cause analysis, explicit waits | +10-20% |
| Cross-browser compatibility | Medium | Medium | Browser matrix testing, conditional logic | +15-25% |

### 9.2 Contingency Guidelines

| Project Phase | Recommended Contingency |
|--------------|:---:|
| Framework Setup (new) | 25 - 30% |
| Framework Setup (extension) | 15 - 20% |
| Test Development (stable app) | 15 - 20% |
| Test Development (evolving app) | 25 - 35% |
| Maintenance (per sprint) | 10 - 15% |
| Maintenance (major release) | 20 - 30% |

---

## 10. Appendix: Sample Estimation Worksheets

### 10.1 Sample: E-Commerce Login Feature Estimation

**JIRA Story:** PROJ-1001 - User Login Functionality
**Complexity:** Medium

| Scenario | Type | Complexity | Est. Effort (hrs) |
|----------|------|-----------|:-:|
| Successful login with valid credentials | Positive | Simple | 5.4 |
| Login with invalid username | Negative | Simple | 3.0 (reuse steps) |
| Login with invalid password | Negative | Simple | 2.0 (reuse steps) |
| Login with blank credentials | Negative | Simple | 2.0 (reuse steps) |
| Remember me functionality | Positive | Medium | 8.0 |
| Account lockout after 3 failed attempts | Negative | Medium | 10.0 |
| Password reset flow | Positive | Complex | 20.0 |
| Social login (Google/Facebook) | Positive | Very Complex | 35.0 |
| **Total Feature Effort** | | | **85.4** |
| Contingency (20%) | | | **17.1** |
| **Grand Total** | | | **102.5 hrs (~13 person-days)** |

### 10.2 Sample: Sprint Estimation (Sprint 12)

| Category | Item | Count | Avg Hrs | Total Hrs |
|----------|------|:---:|:---:|:---:|
| **New Development** | | | | |
| | Simple scripts (login variants) | 4 | 5.4 | 21.6 |
| | Medium scripts (registration, search) | 3 | 12.8 | 38.4 |
| | Complex scripts (checkout flow) | 1 | 26.3 | 26.3 |
| **Maintenance** | | | | |
| | Broken test fixes | 5 | 2.0 | 10.0 |
| | Locator updates | 3 | 1.0 | 3.0 |
| | Flaky test stabilization | 2 | 3.0 | 6.0 |
| | Test data refresh | - | - | 2.0 |
| | Pipeline maintenance | - | - | 1.0 |
| **Subtotal** | | | | **108.3** |
| **Contingency (15%)** | | | | **16.2** |
| **Sprint Total** | | | | **124.5 hrs** |
| **Team Required** | 2 engineers x 80 hrs capacity | | | **78% utilization** |

### 10.3 Sample: Annual Automation Budget

**Assumptions:** Medium-sized web application, 2-week sprints, 26 sprints/year

| Budget Category | Person-Days | % of Total |
|----------------|:---:|:---:|
| Framework setup & enhancement | 20 | 8% |
| New test development (130 scripts) | 120 | 47% |
| Sprint maintenance (26 sprints) | 65 | 25% |
| Release maintenance (4 releases) | 24 | 9% |
| CI/CD & infrastructure | 10 | 4% |
| Training & knowledge transfer | 8 | 3% |
| Reporting & analysis | 10 | 4% |
| **Total Annual Budget** | **257 person-days** | **100%** |

---

## References

1. **ISTQB Foundation Level - Test Automation Engineer Syllabus** (v1.0, 2016)
2. **IEEE 829-2008** - Standard for Software and System Test Documentation
3. **TMap Next** - Business Driven Test Management (Sogeti)
4. **Agile Testing** by Lisa Crispin & Janet Gregory
5. **DORA (DevOps Research and Assessment)** - State of DevOps Reports
6. **World Quality Report** - Capgemini, Sogeti, Micro Focus (Annual Publication)
7. **Gartner Research** - Software Test Automation Best Practices
8. **Forrester Research** - The Total Economic Impact of Test Automation

---

*Document Version: 1.0*
*Last Updated: March 2026*
*Applicable Framework: BDD Selenium Cucumber (Java / Maven / TestNG)*
