import type { FC } from "react";
import { MoneyLines } from "@/components/ui/money-lines";
import { addCalendarDays, formatLongDate } from "@/domain/format";
import type { MoneyLine } from "@/domain/types";

type CustomerQuotePanelProps = {
  reference: string | null;
  issuedOn: string | null;
  validityDays: number;
  specLines: string[] | null;
  deliveryLabel: string | null;
  lines: MoneyLine[] | null;
  status: string | null;
};

export const CustomerQuotePanel: FC<CustomerQuotePanelProps> = ({
  reference,
  issuedOn,
  validityDays,
  specLines,
  deliveryLabel,
  lines,
  status,
}) => {
  return (
    <article className="min-w-0 rounded-xl border border-ink/15 bg-white p-4 font-serif shadow-sm sm:p-5">
      <p className="text-xs tracking-[0.14em] text-ink/50 uppercase sm:tracking-[0.16em]">Customer quote</p>
      <h2 className="mt-1 text-xl break-words">{reference ?? "Draft"}</h2>
      <p className="text-sm break-words text-ink/60">
        {issuedOn
          ? `Issued ${formatLongDate(issuedOn)} · valid until ${formatLongDate(addCalendarDays(issuedOn, validityDays))}`
          : `Valid for ${validityDays} days once issued`}
      </p>
      {lines && specLines ? (
        <>
          <ul className="mt-4 space-y-1 text-sm break-words">
            {specLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {deliveryLabel && <p className="mt-3 text-sm">Delivery {deliveryLabel}</p>}
          <MoneyLines lines={lines} />
        </>
      ) : (
        <p className="mt-6 text-sm text-ink/60">{status}</p>
      )}
    </article>
  );
};
