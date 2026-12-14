/**
 * Single reusable Excalidraw v2 CLI & builder (zero external dependencies).
 *
 * Usage:
 *   1) Pipe a declarative JSON spec via stdin:
 *        node tools/excalidraw.ts --out docs/engineering/my-diagram.excalidraw <<'JSON'
 *        { "title": "...", "containers": [...], "boxes": [...], "texts": [...], "arrows": [...] }
 *        JSON
 *
 *   2) Or pass a JSON spec file:
 *        node tools/excalidraw.ts spec.json docs/engineering/my-diagram.excalidraw
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type ColorPreset =
  | "slate"
  | "blue"
  | "green"
  | "amber"
  | "purple"
  | "rose"
  | "neutral";

export type AnchorSide = "top" | "bottom" | "left" | "right" | "auto";
export type StrokeStyle = "solid" | "dashed" | "dotted";

export interface PaletteStyle {
  stroke: string;
  fill: string;
  text: string;
}

export const PALETTE: Record<ColorPreset, PaletteStyle> = {
  slate: { stroke: "#334155", fill: "#f1f5f9", text: "#0f172a" },
  blue: { stroke: "#1d4ed8", fill: "#dbeafe", text: "#1e3a8a" },
  green: { stroke: "#15803d", fill: "#dcfce7", text: "#14532d" },
  amber: { stroke: "#b45309", fill: "#fef3c7", text: "#78350f" },
  purple: { stroke: "#7e22ce", fill: "#f3e8ff", text: "#581c87" },
  rose: { stroke: "#be123c", fill: "#ffe4e6", text: "#881337" },
  neutral: { stroke: "#64748b", fill: "#ffffff", text: "#0f172a" },
};

export interface ExcalidrawElement {
  id: string;
  type: "rectangle" | "ellipse" | "diamond" | "text" | "arrow" | "line";
  x: number;
  y: number;
  width: number;
  height: number;
  angle: number;
  strokeColor: string;
  backgroundColor: string;
  fillStyle: "solid" | "hachure" | "cross-hatch";
  strokeWidth: number;
  strokeStyle: StrokeStyle;
  roughness: number;
  opacity: number;
  groupIds: string[];
  frameId: string | null;
  index: string;
  roundness: { type: number } | null;
  seed: number;
  version: number;
  versionNonce: number;
  isDeleted: boolean;
  boundElements: Array<{ id: string; type: "text" | "arrow" }> | null;
  updated: number;
  link: string | null;
  locked: boolean;
  text?: string;
  fontSize?: number;
  fontFamily?: number;
  textAlign?: "left" | "center" | "right";
  verticalAlign?: "top" | "middle" | "bottom";
  containerId?: string | null;
  originalText?: string;
  autoResize?: boolean;
  lineHeight?: number;
  points?: Array<[number, number]>;
  lastCommittedPoint?: [number, number] | null;
  startBinding?: { elementId: string; focus: number; gap: number } | null;
  endBinding?: { elementId: string; focus: number; gap: number } | null;
  startArrowhead?: "arrow" | "bar" | "dot" | "triangle" | null;
  endArrowhead?: "arrow" | "bar" | "dot" | "triangle" | null;
}

export interface ExcalidrawDocument {
  type: "excalidraw";
  version: 2;
  source: string;
  elements: ExcalidrawElement[];
  appState: {
    gridSize: number | null;
    gridStep?: number;
    gridModeEnabled?: boolean;
    viewBackgroundColor: string;
  };
  files: Record<string, never>;
}

export interface BoxOptions {
  id?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  color?: ColorPreset;
  strokeStyle?: StrokeStyle;
  strokeWidth?: number;
  fontSize?: number;
  fontFamily?: 1 | 2 | 3;
  roughness?: number;
  fillStyle?: "solid" | "hachure" | "cross-hatch";
}

export interface ContainerOptions {
  id?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  color?: ColorPreset;
  strokeStyle?: StrokeStyle;
  fontSize?: number;
}

export interface TextOptions {
  id?: string;
  x: number;
  y: number;
  text: string;
  fontSize?: number;
  color?: string;
  textAlign?: "left" | "center" | "right";
  fontFamily?: 1 | 2 | 3;
}

export interface ArrowOptions {
  id?: string;
  from: string;
  to: string;
  fromSide?: AnchorSide;
  toSide?: AnchorSide;
  label?: string;
  strokeColor?: string;
  strokeStyle?: StrokeStyle;
  strokeWidth?: number;
  bidirectional?: boolean;
  labelFontSize?: number;
}

export interface DiagramSpec {
  backgroundColor?: string;
  title?: string;
  subtitle?: string;
  containers?: ContainerOptions[];
  boxes?: BoxOptions[];
  texts?: TextOptions[];
  arrows?: ArrowOptions[];
}

interface RectBounds {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export class ExcalidrawBuilder {
  private elements: ExcalidrawElement[] = [];
  private rects = new Map<string, RectBounds>();
  private counter = 1;
  private seedCounter = 1;
  private indexCounter = 0;
  private readonly now = Date.now();
  private readonly backgroundColor: string;

  constructor(options?: { backgroundColor?: string }) {
    this.backgroundColor = options?.backgroundColor ?? "#ffffff";
  }

  private nextId(prefix: string): string {
    return `${prefix}_${this.counter++}`;
  }

  private seed(): number {
    return 100000 + this.seedCounter++ * 7919;
  }

  private nextIndex(): string {
    // Match Excalidraw / pomdtr extension fractional indexes: a0, a1, ... aZ, b0, ...
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const n = this.indexCounter++;
    const prefix = String.fromCharCode(97 + Math.floor(n / chars.length)); // a, b, c, ...
    return `${prefix}${chars[n % chars.length]}`;
  }

  private baseElement(
    id: string,
    type: ExcalidrawElement["type"],
    x: number,
    y: number,
    width: number,
    height: number
  ): ExcalidrawElement {
    const s = this.seed();
    return {
      id,
      type,
      x,
      y,
      width,
      height,
      angle: 0,
      strokeColor: "#1e293b",
      backgroundColor: "transparent",
      fillStyle: "solid",
      strokeWidth: 2,
      strokeStyle: "solid",
      roughness: 1,
      opacity: 100,
      groupIds: [],
      frameId: null,
      index: this.nextIndex(),
      roundness: type === "rectangle" ? { type: 3 } : null,
      seed: s,
      version: 1,
      versionNonce: s + 17,
      isDeleted: false,
      boundElements: [],
      updated: this.now,
      link: null,
      locked: false,
    };
  }

  private estimateTextBox(text: string, fontSize: number): { width: number; height: number } {
    const lines = text.split("\n");
    const longest = Math.max(...lines.map((l) => l.length), 1);
    return {
      width: Math.ceil(longest * fontSize * 0.58),
      height: Math.ceil(lines.length * fontSize * 1.25),
    };
  }

  addContainer(opts: ContainerOptions): string {
    const id = opts.id ?? this.nextId("container");
    const style = PALETTE[opts.color ?? "slate"];
    const fontSize = opts.fontSize ?? 15;

    const rect = this.baseElement(id, "rectangle", opts.x, opts.y, opts.width, opts.height);
    rect.strokeColor = style.stroke;
    rect.backgroundColor = style.fill;
    rect.strokeStyle = opts.strokeStyle ?? "dashed";
    rect.strokeWidth = 2;
    rect.opacity = 85;
    rect.boundElements = [];

    this.elements.push(rect);
    this.rects.set(id, { id, x: opts.x, y: opts.y, width: opts.width, height: opts.height });

    this.addText({
      id: `${id}_title`,
      x: opts.x + 16,
      y: opts.y + 12,
      text: opts.title,
      fontSize,
      color: style.text,
      fontFamily: 2,
    });

    return id;
  }

  addBox(opts: BoxOptions): string {
    const id = opts.id ?? this.nextId("box");
    const textId = `${id}_text`;
    const style = PALETTE[opts.color ?? "neutral"];
    const fontSize = opts.fontSize ?? 14;
    const fontFamily = opts.fontFamily ?? 2;

    const rect = this.baseElement(id, "rectangle", opts.x, opts.y, opts.width, opts.height);
    rect.strokeColor = style.stroke;
    rect.backgroundColor = style.fill;
    rect.fillStyle = opts.fillStyle ?? "solid";
    rect.strokeStyle = opts.strokeStyle ?? "solid";
    rect.strokeWidth = opts.strokeWidth ?? 2;
    rect.roughness = opts.roughness ?? 1;
    rect.boundElements = [{ id: textId, type: "text" }];

    const textDims = this.estimateTextBox(opts.label, fontSize);
    const textEl = this.baseElement(
      textId,
      "text",
      opts.x + Math.max(8, (opts.width - textDims.width) / 2),
      opts.y + Math.max(8, (opts.height - textDims.height) / 2),
      Math.min(opts.width - 16, textDims.width),
      textDims.height
    );
    textEl.strokeColor = style.text;
    textEl.backgroundColor = "transparent";
    textEl.boundElements = null;
    textEl.roundness = null;
    textEl.text = opts.label;
    textEl.originalText = opts.label;
    textEl.autoResize = true;
    textEl.fontSize = fontSize;
    textEl.fontFamily = fontFamily;
    textEl.textAlign = "center";
    textEl.verticalAlign = "middle";
    textEl.containerId = id;
    textEl.lineHeight = 1.25;

    this.elements.push(rect, textEl);
    this.rects.set(id, { id, x: opts.x, y: opts.y, width: opts.width, height: opts.height });
    return id;
  }

  addText(opts: TextOptions): string {
    const id = opts.id ?? this.nextId("text");
    const fontSize = opts.fontSize ?? 16;
    const dims = this.estimateTextBox(opts.text, fontSize);

    const textEl = this.baseElement(id, "text", opts.x, opts.y, dims.width, dims.height);
    textEl.strokeColor = opts.color ?? "#0f172a";
    textEl.backgroundColor = "transparent";
    textEl.boundElements = null;
    textEl.roundness = null;
    textEl.text = opts.text;
    textEl.originalText = opts.text;
    textEl.autoResize = true;
    textEl.fontSize = fontSize;
    textEl.fontFamily = opts.fontFamily ?? 2;
    textEl.textAlign = opts.textAlign ?? "left";
    textEl.verticalAlign = "top";
    textEl.containerId = null;
    textEl.lineHeight = 1.25;

    this.elements.push(textEl);
    return id;
  }

  private anchorPoint(box: RectBounds, side: Exclude<AnchorSide, "auto">): [number, number] {
    switch (side) {
      case "top":
        return [box.x + box.width / 2, box.y];
      case "bottom":
        return [box.x + box.width / 2, box.y + box.height];
      case "left":
        return [box.x, box.y + box.height / 2];
      case "right":
        return [box.x + box.width, box.y + box.height / 2];
    }
  }

  private resolveSides(
    from: RectBounds,
    to: RectBounds,
    fromSide: AnchorSide,
    toSide: AnchorSide
  ): [Exclude<AnchorSide, "auto">, Exclude<AnchorSide, "auto">] {
    const dx = to.x + to.width / 2 - (from.x + from.width / 2);
    const dy = to.y + to.height / 2 - (from.y + from.height / 2);

    const autoFrom: Exclude<AnchorSide, "auto"> =
      Math.abs(dx) > Math.abs(dy) ? (dx >= 0 ? "right" : "left") : dy >= 0 ? "bottom" : "top";
    const autoTo: Exclude<AnchorSide, "auto"> =
      Math.abs(dx) > Math.abs(dy) ? (dx >= 0 ? "left" : "right") : dy >= 0 ? "top" : "bottom";

    return [fromSide === "auto" ? autoFrom : fromSide, toSide === "auto" ? autoTo : toSide];
  }

  addArrow(opts: ArrowOptions): string {
    const fromBox = this.rects.get(opts.from);
    const toBox = this.rects.get(opts.to);
    if (!fromBox || !toBox) {
      throw new Error(`Arrow references unknown box ID: from="${opts.from}", to="${opts.to}"`);
    }

    const id = opts.id ?? this.nextId("arrow");
    const [startSide, endSide] = this.resolveSides(
      fromBox,
      toBox,
      opts.fromSide ?? "auto",
      opts.toSide ?? "auto"
    );

    const [sx, sy] = this.anchorPoint(fromBox, startSide);
    const [ex, ey] = this.anchorPoint(toBox, endSide);
    const dx = ex - sx;
    const dy = ey - sy;

    const arrow = this.baseElement(id, "arrow", sx, sy, Math.abs(dx), Math.abs(dy));
    arrow.strokeColor = opts.strokeColor ?? "#334155";
    arrow.strokeStyle = opts.strokeStyle ?? "solid";
    arrow.strokeWidth = opts.strokeWidth ?? 2;
    arrow.roundness = { type: 2 };
    arrow.points = [
      [0, 0],
      [dx, dy],
    ];
    arrow.lastCommittedPoint = null;
    arrow.startBinding = { elementId: fromBox.id, focus: 0, gap: 4 };
    arrow.endBinding = { elementId: toBox.id, focus: 0, gap: 4 };
    arrow.startArrowhead = opts.bidirectional ? "arrow" : null;
    arrow.endArrowhead = "arrow";
    arrow.boundElements = [];

    const fromEl = this.elements.find((e) => e.id === fromBox.id);
    const toEl = this.elements.find((e) => e.id === toBox.id);
    if (fromEl?.boundElements) fromEl.boundElements.push({ id, type: "arrow" });
    if (toEl?.boundElements) toEl.boundElements.push({ id, type: "arrow" });

    this.elements.push(arrow);

    if (opts.label) {
      const labelId = `${id}_label`;
      const fontSize = opts.labelFontSize ?? 13;
      const dims = this.estimateTextBox(opts.label, fontSize);
      const midX = sx + dx / 2 - dims.width / 2;
      const midY = sy + dy / 2 - dims.height / 2;

      const labelEl = this.baseElement(labelId, "text", midX, midY, dims.width, dims.height);
      labelEl.strokeColor = opts.strokeColor ?? "#334155";
      labelEl.backgroundColor = "#ffffff";
      labelEl.boundElements = null;
      labelEl.roundness = null;
      labelEl.text = opts.label;
      labelEl.originalText = opts.label;
      labelEl.autoResize = true;
      labelEl.fontSize = fontSize;
      labelEl.fontFamily = 2;
      labelEl.textAlign = "center";
      labelEl.verticalAlign = "middle";
      labelEl.containerId = id;
      labelEl.lineHeight = 1.25;

      arrow.boundElements.push({ id: labelId, type: "text" });
      this.elements.push(labelEl);
    }

    return id;
  }

  build(): ExcalidrawDocument {
    return {
      type: "excalidraw",
      version: 2,
      // Match files saved by the pomdtr Excalidraw VS Code/Cursor extension
      source: "https://marketplace.visualstudio.com/items?itemName=pomdtr.excalidraw-editor",
      elements: this.elements,
      appState: {
        gridSize: 20,
        gridStep: 5,
        gridModeEnabled: false,
        viewBackgroundColor: this.backgroundColor,
      },
      files: {},
    };
  }

  save(filePath: string): void {
    const absPath = path.resolve(filePath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, JSON.stringify(this.build(), null, 2) + "\n", "utf8");
    console.log(`Generated Excalidraw diagram: ${absPath} (${this.elements.length} elements)`);
  }
}

export function buildFromSpec(spec: DiagramSpec): ExcalidrawBuilder {
  const builder = new ExcalidrawBuilder({ backgroundColor: spec.backgroundColor });
  if (spec.title) {
    builder.addText({ x: 40, y: 22, text: spec.title, fontSize: 24, color: "#0f172a" });
  }
  if (spec.subtitle) {
    builder.addText({ x: 40, y: 56, text: spec.subtitle, fontSize: 14, color: "#475569" });
  }
  for (const c of spec.containers ?? []) builder.addContainer(c);
  for (const box of spec.boxes ?? []) builder.addBox(box);
  for (const t of spec.texts ?? []) builder.addText(t);
  for (const a of spec.arrows ?? []) builder.addArrow(a);
  return builder;
}

// ---------------------------------------------------------------------------
// CLI entrypoint — lets us draw ANY .excalidraw diagram without writing extra .ts files
// ---------------------------------------------------------------------------
function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h") || args.length === 0) {
    console.log(
      [
        "Usage:",
        "  node tools/excalidraw.ts --out <output.excalidraw>  (reads JSON spec from stdin)",
        "  node tools/excalidraw.ts <spec.json> <output.excalidraw>",
      ].join("\n")
    );
    return;
  }

  let specRaw: string;
  let outFile: string;

  const outIdx = args.indexOf("--out");
  if (outIdx !== -1 && args[outIdx + 1]) {
    outFile = args[outIdx + 1];
    specRaw = fs.readFileSync(0, "utf8");
  } else if (args.length >= 2) {
    specRaw = fs.readFileSync(path.resolve(args[0]), "utf8");
    outFile = args[1];
  } else {
    throw new Error("Expected `--out <output.excalidraw>` (with stdin) or `<spec.json> <output.excalidraw>`.");
  }

  const spec = JSON.parse(specRaw) as DiagramSpec;
  buildFromSpec(spec).save(outFile);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  runCli();
}
