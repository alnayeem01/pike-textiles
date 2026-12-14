# UI Design — Pike Textiles CPQ

**Sketch:** [ui-sketch.excalidraw](./ui-sketch.excalidraw)  
**Theme:** Pattern-book desk — warm paper, charcoal text, one mill-green action.  
**Related:** [Functional Requirements](./functional-requirements.md) | [Architecture](../engineering/architecture.md)

The sketch is the designer’s quote screen. That screen is implemented in `src/components/quote-desk.tsx`. The customer quote is a sheet on the same screen. Admin, login, and ERP stay in the architecture diagram.

Figures on the sketch are an example layout so the panels read as a quote. The costing engine will calculate the real ones.

## Screen

- **Job** — material, colourways, number of books, date required, swatch size, edge, binding, branding, BS 5852 backing, shipping zone, notes.
- **Checks** — blocking errors and warnings (swatch limit, rush, unfeasible date).
- **Internal cost** — materials, worker time, machine time, rush, margin, shipping. Designer only.
- **Customer quote** — specification, goods, shipping, total, delivery, validity. No margin and no hourly rates.
