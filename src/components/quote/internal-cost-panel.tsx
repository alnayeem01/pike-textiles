import type { FC } from "react";
import { MoneyLines } from "@/components/ui/money-lines";
import type { MoneyLine } from "@/domain/types";

type InternalCostPanelProps = {
  lines: MoneyLine[] | null;
  status: string | null;
};

export const InternalCostPanel: FC<InternalCostPanelProps> = ({ lines, status }) => {
  return (
    <article className="min-w-0 rounded-xl border border-ink/10 bg-white p-4 sm:p-5">
      <h2 className="text-lg font-semibold">Internal cost</h2>
      <p className="mt-1 text-sm text-ink/60">Designer only. Goods = base × (1 + margin). Total = goods + shipping.</p>
      {lines ? <MoneyLines lines={lines} /> : <p className="mt-6 text-sm text-ink/60">{status}</p>}
    </article>
  );
};
