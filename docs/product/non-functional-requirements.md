# Non-Functional Requirements — Pike Textiles CPQ Decision Support System

**Document Status:** Revised v1.1  
**Project:** University of Suffolk & Pike Textiles KTP — Configure-Price-Quote (CPQ) Prototype  
**Related Documents:** [Functional Requirements](./functional-requirements.md)

---

## 1. Purpose

This document defines the focused **Non-Functional Requirements (NFR)** governing the quality, maintainability, and scalability of the Pike Textiles Configure-Price-Quote (CPQ) web application—aligned directly with the project brief for both the **Prototype** and **At-Scale** evolution.

---

## 2. Non-Functional Requirements

### NFR-01 — Separation of Concerns & Extensibility
- **Category:** Maintainability | **Priority:** Must Have
- **Requirement:** UI components shall contain no hardcoded material costs, labour/machine rates, shipping rates, costing formulas, or configuration constraint rules (e.g., maximum distinct swatches per sample book). Configuration rules, costing logic, and costing reference data shall be cleanly separated from the interface and modular enough to accommodate new materials, rules, or future product lines without rewriting core UI code.
- **Verification:** Updating a material price or swatch-limit rule requires zero changes to UI source files; the rules and costing engine run independently of the UI.

### NFR-02 — Costing Accuracy & Input Resilience
- **Category:** Reliability / Accuracy | **Priority:** Must Have
- **Requirement:** All monetary calculations shall be deterministic and free from floating-point rounding drift (using exact penny/fixed-precision arithmetic in GBP `£`). Invalid, missing, or out-of-range inputs (e.g., negative quantities, empty fields, past dates) shall be handled gracefully with clear validation messages and never produce `NaN` or broken quote totals.
- **Verification:** Automated unit tests confirm penny-accurate subtotals (`Materials + Labour + Machine + Overheads == Base Cost`) and safe handling of boundary/invalid inputs.

### NFR-03 — Decision Support Explainability & Auditability
- **Category:** Transparency / Traceability | **Priority:** Must Have
- **Requirement:** As a Digital Decision Support System, every calculated quote shall expose an explainable breakdown—showing material, worker time, machine time, complexity, rush adjustments, margin, shipping, triggered rules, and the active costing data/rule version used.
- **Verification:** Every quote output includes a structured itemised breakdown and data/rule version metadata.

### NFR-04 — Interactive Responsiveness
- **Category:** Performance Efficiency | **Priority:** Must Have
- **Requirement:** Rule validation and quote recalculation shall execute fast enough to support live "what-if" exploration as a Pike designer adjusts materials, colours, book quantities, or delivery dates.
- **Verification:** Recalculation completes in `< 100 ms` locally in the prototype (and `< 300 ms` over the API at scale).

### NFR-05 — Designer Usability & Web Portability
- **Category:** Usability / Portability | **Priority:** Must Have
- **Requirement:** The application shall run in standard modern desktop and tablet web browsers without special client installation. It shall provide a clear, domain-intuitive workflow for Pike designers—using plain textile terminology, responsive layout, properly labelled form controls, and unmistakable visual distinction between blocking errors and warnings.
- **Verification:** A designer can configure and generate a complete three-piece suite sample book quote in a single guided screen across modern browsers.

### NFR-06 — Automated Testability
- **Category:** Maintainability / Reliability | **Priority:** Must Have
- **Requirement:** Configuration rules, costing calculations, and the implemented UI screen shall be structured for automated testing via a single command—allowing rule and calculation logic to be unit-tested headlessly alongside UI interaction tests.
- **Verification:** Automated unit and UI test suite passes with coverage across costing calculations, constraint boundaries, and core user flows.

### NFR-07 — Scalability & Safe Rule/Data Versioning at Scale
- **Category:** Scalability / Maintainability | **Priority:** Should Have *(Designed for Scale)*
- **Requirement:** The design shall support scaling from a prototype to multi-user organisational use—allowing multiple designers to generate quotes concurrently while costing administrators update prices and business rules safely with version control, without redeploying the UI or retroactively altering previously issued quotes.
- **Verification:** Costing data and rule schemas carry explicit version metadata; scaling strategy is detailed in `docs/engineering/architecture.md`.

### NFR-08 — Role Separation & Commercial Confidentiality
- **Category:** Security / Governance | **Priority:** Should Have *(Modelled in Prototype; Enforced at Scale)*
- **Requirement:** The system shall distinguish between internal quoting visibility and customer-facing output so Pike Textiles' internal base costs, hourly rates, and profit margins are never exposed on quotes sent to customers. At production scale, role-based access shall separate Designers (quoting within margin rules) from Costing Admins (updating reference prices and rules).
- **Verification:** The prototype provides a dedicated Customer Quote view that omits internal cost and margin breakdowns.

---

## 3. Summary Matrix

| ID | Quality Attribute | Priority | Brief Alignment |
|---|---|---|---|
| **NFR-01** | Separation of Concerns & Extensibility | Must | Deliverable #5 (separate rules & costing data from UI) |
| **NFR-02** | Costing Accuracy & Input Resilience | Must | Accurate cost & quote calculation |
| **NFR-03** | Explainability & Auditability | Must | Digital Decision Support System context |
| **NFR-04** | Interactive Responsiveness | Must | Live designer quoting workflow |
| **NFR-05** | Designer Usability & Web Portability | Must | Web-based app for Pike designer (Deliverable #3) |
| **NFR-06** | Automated Testability | Must | Deliverable #4 (code & test at least one UI screen) |
| **NFR-07** | Scalability & Safe Versioning at Scale | Should | Deliverable #5 (how separation is achieved at scale) |
| **NFR-08** | Role Separation & Confidentiality | Should | Realistic CPQ commercial operation |
