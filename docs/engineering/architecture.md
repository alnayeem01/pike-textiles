# System Architecture — Pike Textiles CPQ

**Related:** [Functional Requirements](../product/functional-requirements.md) | [Non-Functional Requirements](../product/non-functional-requirements.md) | [UI Design](../product/ui-design.md)  
**Diagrams:**
- [Production AWS Architecture (`production-architecture.excalidraw`)](./production-architecture.excalidraw)
- Prototype Architecture *(next)*

---

## 1. Prototype Architecture (What We Build)

Because the prototype focuses on the designer UI screen and clean separation of logic/data without building a backend yet:

- **UI Layer (`Next.js + TypeScript + Tailwind CSS`):** Renders the sample book configuration form, validation messages, internal cost breakdown, and customer quote preview. Contains **no hardcoded prices, rates, or rule limits**.
- **Domain Engine (`src/domain/` — Pure TypeScript):**
  - **Rule Engine:** Validates constraints (e.g., max distinct swatches per sample book, option compatibility, lead-time/rush rules, margin guardrails).
  - **Costing Engine:** Calculates material cost, job complexity, worker time, machine time, volume scaling, margin, and shipping.
- **Data client (`src/data/client.ts`):** The screen asks for `GET /api/rate-cards/current` and `GET /api/rules/current`. In this prototype those calls return the saved responses in `src/data/responses/`. At scale the same two functions call the CPQ service.
- **Hosting:** Next.js on **Firebase App Hosting**, project `pike-textiles-cpq`, app root `/`.

---

## 2. Production System Architecture on AWS (At-Scale)

The diagram is a system view: actors, the web app, one CPQ service, and the two stores. Network detail (VPC, subnets, the load balancer) stays behind the service.

- **Web app (`Next.js` on `Amplify + CloudFront`):** Designer quoting UI and Costing Admin portal. No prices or rules in the UI.
- **Auth (`Amazon Cognito`):** `Pike Designer` and `Costing Admin`.
- **CPQ service (`Express` on `ECS Fargate`, behind an ALB):** The same Rule Engine and Costing Engine, run server-side, plus quote issuance.
- **PostgreSQL (`RDS`):** One database for versioned rules, costing data, and frozen quotes.
- **Quote PDFs (`S3`):** Customer-facing documents. Internal margin stays off the PDF.
- **ERP (future):** Stock and supplier prices sync into the CPQ service, which writes PostgreSQL.

---

## 3. Separating Rules & Costing Data from the UI

- **Prototype:** Updating a material price (e.g., Cotton Velvet £/m²) or a rule (e.g., max swatches per book) only edits files in `src/data/`—zero UI code changes.
- **At Scale:** Data providers swap from reading static JSON to calling the Express API backed by versioned **RDS PostgreSQL** tables. New quotes use the latest published version while past quotes stay linked to their frozen snapshot.
