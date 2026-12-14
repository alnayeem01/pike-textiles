"use client";

import { useEffect, useMemo, useState, type FC } from "react";
import { formOptions } from "@/domain/catalogue";
import { evaluateQuote } from "@/domain/evaluate";
import { addWorkingDays, toIsoDate } from "@/domain/format";
import type { QuoteRequest } from "@/domain/types";
import { ChecksPanel } from "@/components/quote/checks-panel";
import { CustomerQuotePanel } from "@/components/quote/customer-quote-panel";
import { InternalCostPanel } from "@/components/quote/internal-cost-panel";
import { JobForm, type JobFormValues } from "@/components/quote/job-form";

const options = formOptions();

const wholeNumber = (value: string): number | null => (/^\d+$/.test(value) ? Number(value) : null);

const initialJob: JobFormValues = {
  materialId: options.materials[0]?.id ?? "",
  colourways: "8",
  bookCount: "3",
  requiredDate: "",
  swatchSizeId: options.swatchSizes[0]?.id ?? "",
  edgeId: "pinked",
  bindingId: "waterfall-card",
  shippingZoneId: "uk-mainland",
  marginPercent: String(options.margin.defaultPercent),
  branding: false,
  fireRetardant: false,
  notes: "Three-piece suite",
};

export const QuoteDesk: FC = () => {
  const [job, setJob] = useState<JobFormValues>(initialJob);
  const [today, setToday] = useState("");
  const [issued, setIssued] = useState<{ key: string; ref: string; on: string } | null>(null);

  useEffect(() => {
    const iso = toIsoDate(new Date());
    setToday(iso);
    setJob((current) => ({ ...current, requiredDate: addWorkingDays(iso, 12) }));
  }, []);

  const request: QuoteRequest = useMemo(
    () => ({
      materialId: job.materialId,
      colourways: wholeNumber(job.colourways),
      bookCount: wholeNumber(job.bookCount),
      requiredDate: job.requiredDate,
      swatchSizeId: job.swatchSizeId,
      edgeId: job.edgeId,
      bindingId: job.bindingId,
      branding: job.branding,
      fireRetardant: job.fireRetardant,
      shippingZoneId: job.shippingZoneId,
      notes: job.notes,
      marginPercent: wholeNumber(job.marginPercent),
    }),
    [job],
  );

  const formKey = JSON.stringify(request);
  const quote = today ? evaluateQuote(request, today) : null;
  const activeIssue = issued && issued.key === formKey ? issued : null;
  const errors = quote?.issues.filter((item) => item.severity === "error") ?? [];
  const warnings = quote?.issues.filter((item) => item.severity === "warning") ?? [];
  const invalidFields = new Set(errors.map((item) => item.field).filter((field): field is string => Boolean(field)));

  const updateJob = <K extends keyof JobFormValues,>(key: K, value: JobFormValues[K]) => {
    setJob((current) => ({ ...current, [key]: value }));
  };

  const issueQuote = () => {
    if (!quote?.canIssue) return;
    const now = new Date();
    const stamp = `${toIsoDate(now).slice(2).replaceAll("-", "")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
    setIssued({ key: formKey, ref: `PTQ-${stamp}`, on: toIsoDate(now) });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-paper text-ink md:h-dvh md:overflow-hidden">
      <header className="shrink-0 border-b border-ink/10 bg-white/80 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-[max(1rem,env(safe-area-inset-left))] py-4 pr-[max(1rem,env(safe-area-inset-right))] sm:flex-row sm:items-end sm:justify-between sm:py-5">
          <div className="min-w-0">
            <p className="text-xs tracking-[0.14em] text-ink/50 uppercase sm:tracking-[0.18em]">Pike Textiles</p>
            <h1 className="text-xl font-semibold sm:text-2xl">Sample book quote</h1>
          </div>
          <p className="max-w-full text-xs leading-5 text-ink/60 sm:text-right">
            <span className="block sm:inline">Designer view</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Rates {options.rateCardVersion}</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">Rules {options.ruleSetVersion}</span>
          </p>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-4 px-[max(1rem,env(safe-area-inset-left))] pt-4 pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:gap-6 sm:pt-6 md:min-h-0 md:flex-1 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:overflow-hidden lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="min-h-0 min-w-0 md:overflow-y-auto md:overscroll-y-contain">
          <JobForm
            options={options}
            values={job}
            invalidFields={invalidFields}
            canIssue={Boolean(quote?.canIssue)}
            issued={Boolean(activeIssue)}
            onChange={updateJob}
            onSubmit={issueQuote}
          />
        </div>

        <section className="min-h-0 min-w-0 space-y-4 md:overflow-y-auto md:overscroll-y-contain" aria-live="polite">
          <ChecksPanel ready={Boolean(quote)} errors={errors} warnings={warnings} />
          <div className="grid min-w-0 gap-4 xl:grid-cols-2">
            <InternalCostPanel
              lines={quote?.canIssue ? quote.internalLines : null}
              status={quote ? "Fix the checks to price this job." : "Pricing this job…"}
            />
            <CustomerQuotePanel
              reference={activeIssue?.ref ?? null}
              issuedOn={activeIssue?.on ?? null}
              validityDays={options.validityDays}
              specLines={quote?.canIssue ? quote.specLines : null}
              deliveryLabel={quote?.deliveryLabel ?? null}
              lines={quote?.canIssue ? quote.customerLines : null}
              status={
                quote ? "The customer quote appears when the job passes the checks." : "Preparing the customer sheet…"
              }
            />
          </div>
        </section>
      </main>
    </div>
  );
};
