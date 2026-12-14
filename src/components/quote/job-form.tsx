import type { FC } from "react";
import type { FormOptions } from "@/domain/catalogue";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/ui/fields";

export type JobFormValues = {
  materialId: string;
  colourways: string;
  bookCount: string;
  requiredDate: string;
  swatchSizeId: string;
  edgeId: string;
  bindingId: string;
  shippingZoneId: string;
  marginPercent: string;
  branding: boolean;
  fireRetardant: boolean;
  notes: string;
};

type JobFormProps = {
  options: FormOptions;
  values: JobFormValues;
  invalidFields: Set<string>;
  canIssue: boolean;
  issued: boolean;
  onChange: <K extends keyof JobFormValues>(key: K, value: JobFormValues[K]) => void;
  onSubmit: () => void;
};

export const JobForm: FC<JobFormProps> = ({ options, values, invalidFields, canIssue, issued, onChange, onSubmit }) => {
  return (
    <form
      className="min-w-0 rounded-xl border border-ink/10 bg-white p-4 shadow-sm sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="text-lg font-semibold">Job</h2>
      <p className="mt-1 text-sm text-ink/60">Three-piece suite sample books. Totals update as you edit.</p>

      <SelectField
        id="material"
        label="Material"
        value={values.materialId}
        options={options.materials}
        invalid={invalidFields.has("materialId")}
        onChange={(value) => onChange("materialId", value)}
      />

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
        <TextField
          id="colourways"
          label="Colourways"
          className="block text-sm"
          inputMode="numeric"
          value={values.colourways}
          invalid={invalidFields.has("colourways")}
          onChange={(value) => onChange("colourways", value)}
        />
        <TextField
          id="books"
          label="Sample books"
          className="block text-sm"
          inputMode="numeric"
          value={values.bookCount}
          invalid={invalidFields.has("bookCount")}
          onChange={(value) => onChange("bookCount", value)}
        />
      </div>

      <TextField
        id="required-date"
        label="Date required"
        type="date"
        value={values.requiredDate}
        invalid={invalidFields.has("requiredDate")}
        onChange={(value) => onChange("requiredDate", value)}
      />
      <SelectField
        id="swatch-size"
        label="Swatch size"
        value={values.swatchSizeId}
        options={options.swatchSizes}
        onChange={(value) => onChange("swatchSizeId", value)}
      />
      <SelectField
        id="edge"
        label="Edge"
        value={values.edgeId}
        options={options.edges}
        invalid={invalidFields.has("edgeId")}
        onChange={(value) => onChange("edgeId", value)}
      />
      <SelectField
        id="binding"
        label="Binding"
        value={values.bindingId}
        options={options.bindings}
        onChange={(value) => onChange("bindingId", value)}
      />
      <SelectField
        id="zone"
        label="Shipping zone"
        value={values.shippingZoneId}
        options={options.shippingZones}
        onChange={(value) => onChange("shippingZoneId", value)}
      />
      <TextField
        id="margin"
        label="Margin %"
        inputMode="numeric"
        value={values.marginPercent}
        invalid={invalidFields.has("marginPercent")}
        onChange={(value) => onChange("marginPercent", value)}
      />

      <div className="mt-4 space-y-2 text-sm">
        <CheckboxField
          id="branding"
          label="Custom cover branding"
          checked={values.branding}
          onChange={(checked) => onChange("branding", checked)}
        />
        <CheckboxField
          id="fr"
          label="BS 5852 fire-retardant backing"
          checked={values.fireRetardant}
          onChange={(checked) => onChange("fireRetardant", checked)}
        />
      </div>

      <TextAreaField
        id="notes"
        label="Notes"
        maxLength={500}
        value={values.notes}
        invalid={invalidFields.has("notes")}
        onChange={(value) => onChange("notes", value)}
      />

      <button
        type="submit"
        disabled={!canIssue}
        className="mt-5 min-h-12 w-full rounded-md bg-mill px-4 py-3 text-base font-semibold text-white disabled:cursor-not-allowed disabled:bg-ink/20 sm:text-sm"
      >
        {issued ? "Quote issued" : "Issue quote"}
      </button>
    </form>
  );
};
