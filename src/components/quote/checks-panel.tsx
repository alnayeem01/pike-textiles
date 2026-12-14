import type { FC } from "react";
import type { ValidationIssue } from "@/domain/types";

type ChecksPanelProps = {
  ready: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
};

export const ChecksPanel: FC<ChecksPanelProps> = ({ ready, errors, warnings }) => {
  const tone =
    errors.length > 0
      ? "border-rose-200 bg-rose-50 text-rose-950"
      : warnings.length > 0
        ? "border-amber-200 bg-amber-50 text-amber-950"
        : "border-mill/20 bg-mill/10 text-mill-dark";

  return (
    <div className={`min-w-0 rounded-xl border px-4 py-3 text-sm break-words ${tone}`}>
      <h2 className="font-semibold">Checks</h2>
      {!ready && <p className="mt-1">Setting today’s date…</p>}
      {ready && errors.length === 0 && warnings.length === 0 && (
        <p className="mt-1">No issues. Standard lead time. The customer sheet hides margin and hourly rates.</p>
      )}
      <ul className="mt-2 space-y-1">
        {errors.map((item) => (
          <li key={item.id}>{item.message}</li>
        ))}
        {warnings.map((item) => (
          <li key={item.id}>{item.message}</li>
        ))}
      </ul>
    </div>
  );
};
