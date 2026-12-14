import type { FC } from "react";
import type { Choice } from "@/domain/catalogue";

export const fieldClass = (invalid: boolean): string =>
  [
    "mt-1 box-border w-full min-w-0 max-w-full rounded-md border bg-white px-3 py-2.5 text-base text-ink outline-none [@media(hover:hover)]:sm:text-sm",
    invalid ? "border-rose-700" : "border-ink/15 focus:border-mill",
  ].join(" ");

type FieldFrame = {
  id: string;
  label: string;
  invalid?: boolean;
  className?: string;
};

type SelectFieldProps = FieldFrame & {
  value: string;
  options: Choice[];
  onChange: (value: string) => void;
};

export const SelectField: FC<SelectFieldProps> = ({
  id,
  label,
  value,
  options,
  invalid = false,
  className = "mt-4 block text-sm",
  onChange,
}) => {
  return (
    <label className={className} htmlFor={id}>
      {label}
      <select id={id} className={fieldClass(invalid)} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
};

type TextFieldProps = FieldFrame & {
  value: string;
  type?: "text" | "date";
  inputMode?: "numeric";
  onChange: (value: string) => void;
};

export const TextField: FC<TextFieldProps> = ({
  id,
  label,
  value,
  invalid = false,
  type = "text",
  inputMode,
  className = "mt-4 block text-sm",
  onChange,
}) => {
  return (
    <label className={className} htmlFor={id}>
      {label}
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        className={fieldClass(invalid)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

type TextAreaFieldProps = FieldFrame & {
  value: string;
  maxLength?: number;
  rows?: number;
  onChange: (value: string) => void;
};

export const TextAreaField: FC<TextAreaFieldProps> = ({
  id,
  label,
  value,
  invalid = false,
  maxLength,
  rows = 3,
  onChange,
}) => {
  return (
    <label className="mt-4 block text-sm" htmlFor={id}>
      {label}
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        className={fieldClass(invalid)}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

type CheckboxFieldProps = {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export const CheckboxField: FC<CheckboxFieldProps> = ({ id, label, checked, onChange }) => {
  return (
    <label className="flex min-h-11 items-center gap-3 leading-5" htmlFor={id}>
      <input id={id} className="size-5 shrink-0" type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="min-w-0">{label}</span>
    </label>
  );
};
