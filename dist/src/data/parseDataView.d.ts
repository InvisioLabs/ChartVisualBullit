import powerbi from "powerbi-visuals-api";
export type ParsedDataView = {
    ok: false;
    reason: "no-data" | "missing-measures" | "empty-measure-values";
} | {
    ok: true;
    category?: powerbi.DataViewCategoryColumn;
    values: powerbi.DataViewValueColumns;
};
export declare function parseDataView(dv?: powerbi.DataView): ParsedDataView;
