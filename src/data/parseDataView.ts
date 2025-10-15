import powerbi from "powerbi-visuals-api";

export type ParsedDataView =
  | { ok: false; reason: "no-data" | "missing-measures" | "empty-measure-values" }
  | { ok: true; category?: powerbi.DataViewCategoryColumn; values: powerbi.DataViewValueColumns };

export function parseDataView(dv?: powerbi.DataView): ParsedDataView {
  const categorical = dv?.categorical;

  if (!categorical) {
    return { ok: false, reason: "no-data" };
  }

  const category = categorical.categories?.[0];
  const categoryHasValues = !!category?.values?.length;
  const values = (categorical.values ?? []) as powerbi.DataViewValueColumns;
  const hasValueColumns = values.length > 0;
  const hasAnyValueRows = values.some(column => !!column?.values?.length);

  if (!categoryHasValues && hasValueColumns && !hasAnyValueRows) {
    return { ok: false, reason: "empty-measure-values" };
  }

  if (!categoryHasValues && !hasValueColumns) {
    return { ok: false, reason: "no-data" };
  }

  if (categoryHasValues && !hasValueColumns) {
    return { ok: false, reason: "missing-measures" };
  }

  if (hasValueColumns && !hasAnyValueRows) {
    return { ok: false, reason: "empty-measure-values" };
  }

  return {
    ok: true,
    category: categoryHasValues ? category : undefined,
    values,
  };
}
