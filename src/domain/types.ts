export type Material = {
  id: string;
  label: string;
  pencePerM2: number;
  gsm: number;
  wasteBasisPoints: number;
};

export type SwatchSize = {
  id: string;
  label: string;
  widthCm: number;
  heightCm: number;
};

export type EdgeFinish = {
  id: string;
  label: string;
  labourSecondsPerSwatch: number;
  machineSecondsPerSwatch: number;
  complexityPoints: number;
};

export type Binding = {
  id: string;
  label: string;
  materialPencePerBook: number;
  weightGrams: number;
  labourSecondsPerBook: number;
  machineSecondsPerBook: number;
  complexityPoints: number;
};

export type ShippingBand = {
  maxGrams: number;
  standardPence: number;
  expressPence: number;
};

export type ShippingZone = {
  id: string;
  label: string;
  standardDays: number;
  expressDays: number;
  bands: ShippingBand[];
};

export type CostingData = {
  version: string;
  labourPencePerHour: number;
  machinePencePerHour: number;
  fireRetardantPencePerM2: number;
  brandingSetupPence: number;
  packagingPencePerBook: number;
  packagingGramsPerBook: number;
  materials: Material[];
  swatchSizes: SwatchSize[];
  edges: EdgeFinish[];
  bindings: Binding[];
  shippingZones: ShippingZone[];
  timings: {
    setupSeconds: number;
    changeoverSecondsPerColourway: number;
    cutLabourSecondsPerSwatch: number;
    cutMachineSecondsPerSwatch: number;
    mountSecondsPerSwatch: number;
    qaSecondsPerBook: number;
    machineChangeoverSecondsPerColourway: number;
  };
};

export type RuleSet = {
  version: string;
  bindingLimits: Record<string, Record<string, number>>;
  blockedCombinations: Array<{ edgeId: string; materialId: string; message: string }>;
  minBooks: number;
  maxBooks: number;
  maxColourways: number;
  brandingMinBooks: number;
  margin: { defaultPercent: number; floorPercent: number; ceilingPercent: number };
  leadTime: {
    baseProductionDays: number;
    extraDayPerBooks: number;
    mediumExtraDays: number;
    highExtraDays: number;
    minimumProductionDays: number;
    rushSurchargePercent: number;
  };
  complexityTiers: Array<{ maxScore: number; name: string; overheadPercent: number }>;
  volumeDiscounts: Array<{ minBooks: number; percent: number }>;
  validityDays: number;
  vatPercent: number;
};

export type QuoteRequest = {
  materialId: string;
  colourways: number | null;
  bookCount: number | null;
  requiredDate: string;
  swatchSizeId: string;
  edgeId: string;
  bindingId: string;
  branding: boolean;
  fireRetardant: boolean;
  shippingZoneId: string;
  notes: string;
  marginPercent: number | null;
};

export type ValidationIssue = {
  id: string;
  severity: "error" | "warning";
  field?: string;
  message: string;
};

export type MoneyLine = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export type QuoteEvaluation = {
  issues: ValidationIssue[];
  canIssue: boolean;
  leadTime: "incomplete" | "standard" | "rush" | "unfeasible";
  versions: { rateCard: string; ruleSet: string };
  specLines: string[];
  internalLines: MoneyLine[];
  customerLines: MoneyLine[];
  totalLabel: string | null;
  perBookLabel: string | null;
  deliveryLabel: string | null;
  validityDays: number;
};
