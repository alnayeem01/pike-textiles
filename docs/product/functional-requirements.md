# Functional Requirements — Pike Textiles CPQ Decision Support System

**Document Status:** Revised v1.1  
**Project:** University of Suffolk & Pike Textiles KTP — Configure-Price-Quote (CPQ) Prototype  
**Related Documents:** [Non-Functional Requirements](./non-functional-requirements.md)

---

## 1. Scope & Scenario

This document defines the **Functional Requirements (FR)** for a web-based Configure-Price-Quote (CPQ) application for **Pike Textiles**.

A customer requests a quote for a set of upholstery swatches compiled into sample books for a **three-piece suite of furniture**. Using the web app, a **Pike Designer** configures the job, validates it against business constraints, calculates production costs (materials, volume, complexity, worker time, and machine time), adds a suitable margin and shipping cost, and issues a proposed quote.

**Actors:**
- **Pike Designer** *(Primary — Prototype & Production):* Configures sample books, inspects cost breakdowns, and issues customer quotes.
- **Costing / Operations Admin** *(Secondary — Externalised in Prototype; Admin UI at Scale):* Maintains material prices, labour/machine rates, shipping tables, and business rules.
- **Customer** *(Output Consumer):* Receives the commercial proposed quote without internal cost/margin visibility.

**MoSCoW Scope:** **Must** = implemented & tested in the prototype | **Should** = designed & partially supported | **Could** = potential future KTP capabilities.

---

## 2. Core Functional Requirements (Prototype Scope)

### 2.1 Order & Sample Book Configuration

- **FR-01 — Material Selection (`Must`):** The designer can select one or more upholstery materials from an externalised catalogue (showing cost per m², fabric weight in GSM, and handling/waste characteristics). At least one material is required.
- **FR-02 — Swatch Count & Colour Variety (`Must`):** The designer can specify the number of distinct colourways per selected material (and thus total distinct swatches per sample book). Counts must be positive integers; distinct colourways drive changeover time and job complexity.
- **FR-03 — Sample Book Volume (`Must`):** The designer can specify the number of sample books to produce, subject to rule-defined order quantity bounds, viewing both total order price and per-book unit price.
- **FR-04 — Required Delivery Date (`Must`):** The designer can enter the customer's target delivery date. The system calculates available working days against estimated production and transit time.
- **FR-05 — Additional Job Requirements (`Must`):** The designer can specify job-specific options affecting rules, materials, or timing:
  - Swatch dimensions (e.g., Standard 10×10 cm, Large 15×15 cm)
  - Edge finish (e.g., Straight Cut, Pinked, Overlocked)
  - Book binding style (e.g., Waterfall Card, Ring-Bound Folder, Hardcover Binder)
  - Optional custom cover branding/embossing
  - Optional UK upholstery fire-retardant backing/labelling (BS 5852)
  - Shipping destination zone (e.g., UK Mainland, UK Remote, EU, International)
  - Free-text customer/production notes carried onto the quote

### 2.2 Configuration Validation & Business Rules

- **FR-06 — Sample Book Capacity & Compatibility Constraints (`Must`):** The system validates configurations against externalised business rules—including the **maximum number of distinct swatches permitted per sample book** (varying by binding style and swatch size) and incompatible option combinations (e.g., overlocking faux leather, or custom embossing below minimum order volume). Blocking errors prevent quote issuance and explain the rule triggered; advisory warnings inform the designer without blocking.
- **FR-07 — Lead-Time Feasibility & Rush Rules (`Must`):** The system compares available working days against estimated production + shipping lead time:
  - **Standard:** Meets standard turnaround with no surcharge.
  - **Rush / Expedited:** Shorter than standard but above minimum feasible turnaround; triggers a clear warning and applies a rule-defined rush surcharge.
  - **Unfeasible:** Below minimum achievable turnaround; blocks issuance and reports the earliest feasible delivery date.

### 2.3 Costing & Complexity Engine

- **FR-08 — Material Cost Calculation (`Must`):** Calculates total material cost from fabric area consumed (swatch size × swatch count × book count × material waste factor), optional fire-retardant backing, book covers/binding hardware, and packaging.
- **FR-09 — Volume Scaling & Setup Amortisation (`Must`):** Separates fixed setup costs (roll loading, colourway changeovers, branding setup) from variable per-book costs, and applies rule-defined volume discount tiers as book quantity increases.
- **FR-10 — Job Complexity Calculation (`Must`):** Derives a deterministic **Complexity Tier** (Low / Medium / High) and overhead factor from measurable job drivers: number of distinct materials, distinct colourways, edge finishing method, binding style, custom branding, and special treatments.
- **FR-11 — Worker (Labour) Time & Cost (`Must`):** Estimates operator hours across production stages (setup/pulling, cutting, edge finishing, swatch mounting/collating, binding, QA/packing) and multiplies by externalised labour hourly rates.
- **FR-12 — Machine Time & Cost (`Must`):** Estimates equipment hours (cutting, pinking/overlocking, binding/embossing) including material/colour changeover time, and multiplies by externalised machine hourly rates.

### 2.4 Pricing, Shipping & Quote Issuance

- **FR-13 — Margin Application & Guardrails (`Must`):** Applies a rule-defaulted profit margin (e.g., 35% markup on base cost) that the designer can adjust within permitted guardrails (e.g., warning/block below minimum margin floor). Formula is transparent:
  - `Base Cost = Materials + Worker Cost + Machine Cost + Complexity/Setup Overhead + Rush Surcharge`
  - `Quoted Goods Price = Base Cost × (1 + Margin %)` *(after any applicable volume discount)*
  - `Total Proposed Quote = Quoted Goods Price + Shipping Cost` *(ex. UK VAT, with optional 20% VAT line)*
- **FR-14 — Shipping Cost Calculation (`Must`):** Estimates total consignment weight (kg) from fabric GSM, swatch area, binding weight, and book quantity, then looks up shipping cost by weight band, destination zone, and delivery speed (Standard vs. Express for rush dates).
- **FR-15 — Proposed Quote Issuance (`Must` / Print `Should`):** Generates a structured quote with reference ID, issue date, validity period (30 days), specification summary, estimated delivery date, and pricing:
  - **Internal Designer View:** Full itemised breakdown (materials, worker hours/cost, machine hours/cost, complexity tier, rush fee, base cost, margin, shipping, total).
  - **Customer-Facing Quote View:** Clean commercial quote (specifications, unit price, goods total, shipping, optional VAT, grand total, delivery date) omitting internal costs and margins, with print/export support (`Should`).

---

## 3. Potential At-Scale Requirements (Future KTP Roadmap)

- **FR-16 — Externalised Data & Rule Administration (`Should`):** Operations/Costing Admins can update material costs, hourly rates, shipping tables, and constraint rules via a managed interface/API with version tracking and zero UI code changes.
- **FR-17 — Quote History & Re-Quoting (`Could`):** Designers can save, search, and clone historical quotes, preserving the frozen rate-card snapshot active when each quote was issued.
- **FR-18 — Margin Approval Workflow & ERP Sync (`Could`):** Quotes below margin thresholds route to a manager for approval; fabric prices and live stock levels synchronise with Pike Textiles' ERP/inventory system.

---

## 4. Assumptions & Brief Traceability

**Assumptions:** UK commercial context (`GBP £`, metric units `cm`/`m²`/`kg`/`GSM`, `BS 5852` upholstery compliance); realistic estimated rates for prototype data, cleanly replaceable with live Pike Textiles figures.

| Project Brief Element | Functional Requirements |
|---|---|
| Specify materials | FR-01 |
| Specify number & variety of colours for swatches | FR-02 |
| Specify number of sample books | FR-03, FR-09 |
| Specify date required | FR-04, FR-07 |
| Specify any other requirements | FR-05 |
| Calculate cost: materials, volume, complexity, worker & machine time | FR-08, FR-09, FR-10, FR-11, FR-12 |
| Issue proposed quote adding suitable margin & shipping cost | FR-13, FR-14, FR-15 |
| Separate rules (e.g., max swatches/book) & costing data from UI | FR-06, FR-16 *(+ NFR-01)* |
