# System Architecture — Pike Textiles CPQ

**Related:** [Functional Requirements](../product/functional-requirements.md) | [Non-Functional Requirements](../product/non-functional-requirements.md)  
**Diagram:** *(Excalidraw diagram to be linked here)*

---

## 1. Prototype Architecture (What We Build)

Because the prototype focuses on the designer UI screen and clean separation of logic/data without building a backend yet:

- **UI Layer (`Next.js + TypeScript + Tailwind CSS`):** Renders the sample book configuration form, validation messages, internal cost breakdown, and customer quote preview. Contains **no hardcoded prices, rates, or rule limits**.
- **Domain Engine (`src/domain/` — Pure TypeScript):**
  - **Rule Engine:** Validates constraints (e.g., max distinct swatches per sample book, option compatibility, lead-time/rush rules, margin guardrails).
  - **Costing Engine:** Calculates material cost, job complexity, worker time, machine time, volume scaling, margin, and shipping.
- **Static Data Folder (`src/data/`):** Holds externalised JSON files for **costing data** (material prices, GSM, labour/machine rates, shipping bands) and **business rules** (swatch limits, complexity weights, rush thresholds).
- **Hosting:** Static export deployed to **Firebase Hosting**.

---

## 2. Production At-Scale Architecture (How It Evolves)

To scale across multiple Pike Textiles designers, admins, and future product lines:

- **Frontend (`Next.js + TypeScript + Tailwind CSS`):** Designer Quoting App + Admin Portal for managing prices and rules.
- **Backend API (`Node.js / Express + TypeScript`):**
  - Enforces **Auth & RBAC** (Designers quote within margin limits; Costing Admins update prices/rules; Managers approve exceptions).
  - Runs the **same TypeScript Rule & Costing Engine** server-side as the single source of truth.
- **Database (`PostgreSQL`):** Stores versioned costing rate cards, configuration rules (structured tables / JSONB), saved quotes with frozen snapshots, and user roles—managed via PostgreSQL / pgAdmin.
- **Future Integrations:** Syncs live fabric prices and stock levels from Pike Textiles' ERP/inventory system.

---

## 3. Separating Rules & Costing Data from the UI

- **Prototype:** Updating a material price (e.g., Cotton Velvet £/m²) or a rule (e.g., max swatches per book) only edits files in `src/data/`—zero UI code changes.
- **At Scale:** Data providers swap from reading static JSON to calling the Express API backed by versioned PostgreSQL tables. New quotes pull the latest published version while past quotes stay linked to their original snapshot.
