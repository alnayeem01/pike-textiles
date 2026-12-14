import { costing, rules } from "./catalogue";
import {
  addWorkingDays,
  formatGbp,
  formatHours,
  formatLongDate,
  parseIsoDate,
  workingDaysBetween,
} from "./format";
import type { QuoteEvaluation, QuoteRequest, ValidationIssue } from "./types";

function issue(id: string, severity: ValidationIssue["severity"], message: string, field?: string): ValidationIssue {
  return { id, severity, message, field };
}

function incomplete(issues: ValidationIssue[]): QuoteEvaluation {
  return {
    issues,
    canIssue: false,
    leadTime: issues.some((item) => item.id === "LEAD-BLOCK") ? "unfeasible" : "incomplete",
    versions: { rateCard: costing.version, ruleSet: rules.version },
    specLines: [],
    internalLines: [],
    customerLines: [],
    totalLabel: null,
    perBookLabel: null,
    deliveryLabel: null,
    validityDays: rules.validityDays,
  };
}

export function evaluateQuote(request: QuoteRequest, todayIso: string): QuoteEvaluation {
  const issues: ValidationIssue[] = [];
  const material = costing.materials.find((item) => item.id === request.materialId);
  const size = costing.swatchSizes.find((item) => item.id === request.swatchSizeId);
  const edge = costing.edges.find((item) => item.id === request.edgeId);
  const binding = costing.bindings.find((item) => item.id === request.bindingId);
  const zone = costing.shippingZones.find((item) => item.id === request.shippingZoneId);

  if (!material) issues.push(issue("MATERIAL", "error", "Choose a material.", "materialId"));
  if (!size) issues.push(issue("SIZE", "error", "Choose a swatch size.", "swatchSizeId"));
  if (!edge) issues.push(issue("EDGE", "error", "Choose an edge finish.", "edgeId"));
  if (!binding) issues.push(issue("BINDING", "error", "Choose a binding.", "bindingId"));
  if (!zone) issues.push(issue("ZONE", "error", "Choose a shipping zone.", "shippingZoneId"));

  if (request.colourways === null) {
    issues.push(issue("COLOURWAYS", "error", "Enter the number of colourways as a whole number.", "colourways"));
  } else if (request.colourways < 1 || request.colourways > rules.maxColourways) {
    issues.push(
      issue(
        "COLOURWAYS",
        "error",
        `Enter between 1 and ${rules.maxColourways} colourways.`,
        "colourways",
      ),
    );
  }

  if (request.bookCount === null) {
    issues.push(issue("BOOKS", "error", "Enter the number of sample books as a whole number.", "bookCount"));
  } else if (request.bookCount < rules.minBooks || request.bookCount > rules.maxBooks) {
    issues.push(
      issue(
        "BOOKS",
        "error",
        `Enter between ${rules.minBooks} and ${rules.maxBooks} sample books.`,
        "bookCount",
      ),
    );
  }

  if (request.marginPercent === null) {
    issues.push(issue("MARGIN", "error", "Enter the margin as a whole number.", "marginPercent"));
  } else if (
    request.marginPercent < rules.margin.floorPercent ||
    request.marginPercent > rules.margin.ceilingPercent
  ) {
    issues.push(
      issue(
        "MARGIN-BAND",
        "error",
        `MARGIN-BAND — margin must stay between ${rules.margin.floorPercent}% and ${rules.margin.ceilingPercent}%.`,
        "marginPercent",
      ),
    );
  }

  if (!request.requiredDate) {
    issues.push(issue("DATE", "error", "Choose the required delivery date.", "requiredDate"));
  } else if (!parseIsoDate(request.requiredDate)) {
    issues.push(issue("DATE", "error", "Enter a real delivery date.", "requiredDate"));
  } else if (request.requiredDate <= todayIso) {
    issues.push(issue("DATE-PAST", "error", "DATE-PAST — the required date must be after today.", "requiredDate"));
  }

  if (request.notes.length > 500) {
    issues.push(issue("NOTES", "error", "Keep notes to 500 characters.", "notes"));
  }

  if (material && edge) {
    const blocked = rules.blockedCombinations.find(
      (rule) => rule.materialId === material.id && rule.edgeId === edge.id,
    );
    if (blocked) issues.push(issue("EDGE-MATERIAL", "error", `EDGE-MATERIAL — ${blocked.message}`, "edgeId"));
  }

  if (size && binding && request.colourways !== null && request.colourways >= 1) {
    const limit = rules.bindingLimits[binding.id]?.[size.id];
    if (limit !== undefined && request.colourways > limit) {
      issues.push(
        issue(
          "SWATCH-LIMIT",
          "error",
          `SWATCH-LIMIT — ${binding.label} holds ${limit} swatches at ${size.label}. This job has ${request.colourways}.`,
          "colourways",
        ),
      );
    }
  }

  if (request.branding && request.bookCount !== null && request.bookCount < rules.brandingMinBooks) {
    issues.push(
      issue(
        "BRAND-MIN",
        "error",
        `BRAND-MIN — cover branding needs at least ${rules.brandingMinBooks} books.`,
        "branding",
      ),
    );
  }

  if (issues.some((item) => item.severity === "error") || !material || !size || !edge || !binding || !zone) {
    return incomplete(issues);
  }

  const colourways = request.colourways as number;
  const bookCount = request.bookCount as number;
  const marginPercent = request.marginPercent as number;
  const swatches = colourways * bookCount;
  const swatchCm2 = size.widthCm * size.heightCm;
  const fabricCm2 = Math.round((swatchCm2 * swatches * material.wasteBasisPoints) / 10000);
  const fabricPence = Math.round((fabricCm2 * material.pencePerM2) / 10000);
  const backingPence = request.fireRetardant
    ? Math.round((fabricCm2 * costing.fireRetardantPencePerM2) / 10000)
    : 0;
  const bindingPence = binding.materialPencePerBook * bookCount;
  const packagingPence = costing.packagingPencePerBook * bookCount;
  const brandingPence = request.branding ? costing.brandingSetupPence : 0;
  const materialsPence = fabricPence + backingPence + bindingPence + packagingPence + brandingPence;

  const timings = costing.timings;
  const labourSeconds =
    timings.setupSeconds +
    timings.changeoverSecondsPerColourway * colourways +
    (timings.cutLabourSecondsPerSwatch + edge.labourSecondsPerSwatch + timings.mountSecondsPerSwatch) * swatches +
    binding.labourSecondsPerBook * bookCount +
    timings.qaSecondsPerBook * bookCount;
  const machineSeconds =
    (timings.cutMachineSecondsPerSwatch + edge.machineSecondsPerSwatch) * swatches +
    timings.machineChangeoverSecondsPerColourway * colourways +
    binding.machineSecondsPerBook * bookCount;
  const labourPence = Math.round((labourSeconds * costing.labourPencePerHour) / 3600);
  const machinePence = Math.round((machineSeconds * costing.machinePencePerHour) / 3600);

  const colourwayPoints = colourways >= 12 ? 3 : colourways >= 6 ? 2 : 1;
  const complexityScore =
    colourwayPoints +
    edge.complexityPoints +
    binding.complexityPoints +
    (request.branding ? 2 : 0) +
    (request.fireRetardant ? 1 : 0);
  const tier =
    rules.complexityTiers.find((item) => complexityScore <= item.maxScore) ??
    rules.complexityTiers[rules.complexityTiers.length - 1];
  const complexityPence = Math.round(((labourPence + machinePence) * tier.overheadPercent) / 100);

  const productionExtra =
    tier.name === "High" ? rules.leadTime.highExtraDays : tier.name === "Medium" ? rules.leadTime.mediumExtraDays : 0;
  const volumeExtra = Math.floor(Math.max(0, bookCount - 1) / rules.leadTime.extraDayPerBooks);
  const standardLead = rules.leadTime.baseProductionDays + productionExtra + volumeExtra + zone.standardDays;
  const minimumLead = rules.leadTime.minimumProductionDays + zone.expressDays;
  const available = workingDaysBetween(todayIso, request.requiredDate);

  if (available < minimumLead) {
    const earliest = formatLongDate(addWorkingDays(todayIso, minimumLead));
    issues.push(
      issue(
        "LEAD-BLOCK",
        "error",
        `LEAD-BLOCK — this date cannot be met. The earliest delivery is ${earliest}.`,
        "requiredDate",
      ),
    );
    return incomplete(issues);
  }

  const rush = available < standardLead;
  const beforeRush = materialsPence + labourPence + machinePence + complexityPence;
  const rushPence = rush ? Math.round((beforeRush * rules.leadTime.rushSurchargePercent) / 100) : 0;
  if (rush) {
    issues.push(
      issue(
        "LEAD-RUSH",
        "warning",
        `LEAD-RUSH — the date is inside the ${standardLead}-day standard lead time. A ${rules.leadTime.rushSurchargePercent}% rush surcharge applies.`,
        "requiredDate",
      ),
    );
  }

  const discount = [...rules.volumeDiscounts].reverse().find((item) => bookCount >= item.minBooks);
  const discountPercent = discount?.percent ?? 0;
  const running = beforeRush + rushPence;
  const discountPence = Math.round((running * discountPercent) / 100);
  const basePence = running - discountPence;
  const goodsPence = Math.round((basePence * (100 + marginPercent)) / 100);

  const grams =
    Math.round((material.gsm * fabricCm2) / 10000) +
    binding.weightGrams * bookCount +
    costing.packagingGramsPerBook * bookCount;
  const band = zone.bands.find((item) => grams <= item.maxGrams);
  if (!band) {
    const heaviest = zone.bands[zone.bands.length - 1];
    issues.push(
      issue(
        "SHIP-WEIGHT",
        "error",
        `SHIP-WEIGHT — this consignment is above ${heaviest.maxGrams / 1000} kg. Reduce the order or ask operations for a carrier price.`,
      ),
    );
    return incomplete(issues);
  }

  const shippingPence = rush ? band.expressPence : band.standardPence;
  const totalPence = goodsPence + shippingPence;
  const perBookPence = Math.round(totalPence / bookCount);
  const vatPence = Math.round((totalPence * rules.vatPercent) / 100);

  const partSum = materialsPence + labourPence + machinePence + complexityPence + rushPence - discountPence;
  if (partSum !== basePence) {
    issues.push(issue("TOTALS", "error", "The cost lines do not add up to the base cost. Quote blocked."));
    return incomplete(issues);
  }

  const specLines = [
    `${bookCount} sample ${bookCount === 1 ? "book" : "books"}`,
    `${material.label} · ${colourways} colourways`,
    `${size.label} · ${edge.label.toLowerCase()}`,
    binding.label + (request.fireRetardant ? " · BS 5852 backing" : ""),
    zone.label,
  ];
  if (request.branding) specLines.push("Custom cover branding");
  if (request.notes.trim()) specLines.push(request.notes.trim());

  const internalLines = [
    { label: "Fabric", value: formatGbp(fabricPence) },
    ...(backingPence > 0 ? [{ label: "Fire-retardant backing", value: formatGbp(backingPence) }] : []),
    { label: "Binding and packaging", value: formatGbp(bindingPence + packagingPence) },
    ...(brandingPence > 0 ? [{ label: "Branding setup", value: formatGbp(brandingPence) }] : []),
    { label: `Worker ${formatHours(labourSeconds)}`, value: formatGbp(labourPence) },
    { label: `Machine ${formatHours(machineSeconds)}`, value: formatGbp(machinePence) },
    { label: `Complexity ${tier.name} (${tier.overheadPercent}%)`, value: formatGbp(complexityPence) },
    ...(rushPence > 0
      ? [{ label: `Rush surcharge (${rules.leadTime.rushSurchargePercent}%)`, value: formatGbp(rushPence) }]
      : []),
    ...(discountPence > 0 ? [{ label: `Volume discount (${discountPercent}%)`, value: formatGbp(-discountPence) }] : []),
    { label: "Base cost", value: formatGbp(basePence) },
    { label: `Margin ${marginPercent}%`, value: formatGbp(goodsPence - basePence) },
    { label: "Goods", value: formatGbp(goodsPence) },
    { label: rush ? "Express shipping" : "Shipping", value: formatGbp(shippingPence) },
    { label: "Quote total", value: formatGbp(totalPence), emphasis: true },
    { label: "Per book", value: formatGbp(perBookPence) },
  ];

  const customerLines = [
    { label: "Goods", value: formatGbp(goodsPence) },
    { label: "Shipping", value: formatGbp(shippingPence) },
    { label: "Total ex VAT", value: formatGbp(totalPence), emphasis: true },
    { label: "Per book", value: formatGbp(perBookPence) },
    { label: `UK VAT ${rules.vatPercent}%, if charged`, value: formatGbp(vatPence) },
  ];

  return {
    issues,
    canIssue: true,
    leadTime: rush ? "rush" : "standard",
    versions: { rateCard: costing.version, ruleSet: rules.version },
    specLines,
    internalLines,
    customerLines,
    totalLabel: formatGbp(totalPence),
    perBookLabel: formatGbp(perBookPence),
    deliveryLabel: formatLongDate(request.requiredDate),
    validityDays: rules.validityDays,
  };
}
