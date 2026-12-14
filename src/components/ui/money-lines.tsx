import type { FC } from "react";
import type { MoneyLine } from "@/domain/types";

type MoneyLinesProps = {
  lines: MoneyLine[];
};

export const MoneyLines: FC<MoneyLinesProps> = ({ lines }) => {
  return (
    <dl className="mt-4 space-y-2 text-sm">
      {lines.map((line) => (
        <div key={line.label} className="flex items-start justify-between gap-3">
          <dt className={line.emphasis ? "min-w-0 break-words font-semibold" : "min-w-0 break-words text-ink/70"}>{line.label}</dt>
          <dd className={line.emphasis ? "shrink-0 font-semibold text-mill tabular-nums" : "shrink-0 tabular-nums"}>
            {line.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};
