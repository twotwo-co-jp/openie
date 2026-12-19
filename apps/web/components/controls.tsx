"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui-sdk/react/select";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";

/** ラベル付きセレクト（ui-sdk の Select）。 */
export function SelectField<T extends string>({
  label,
  value,
  onValueChange,
  options,
}: {
  label: string;
  value: T;
  onValueChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <Field className="mb-4">
      <FieldLabel>{label}</FieldLabel>
      <Select value={value} items={options} onValueChange={(v) => v != null && onValueChange(v as T)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

/** ラベルと現在値の表示つきスライダー（ui-sdk の Slider）。 */
export function SliderField({
  label,
  output,
  value,
  onValueChange,
  min,
  max,
  step = 1,
}: {
  label: string;
  output: string;
  value: number;
  onValueChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
}) {
  return (
    <Field className="mb-4">
      <Slider value={value} min={min} max={max} step={step} onValueChange={(v) => onValueChange(v as number)}>
        <div className="mb-1 flex items-baseline justify-between">
          <FieldLabel>{label}</FieldLabel>
          <output className="num text-sm font-semibold">{output}</output>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label={label} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  );
}
