import powerbi from "powerbi-visuals-api";
import type { BulletRow } from "../components/bulletchart";
export declare function calculatePercentageChange(current: number, previous: number): number;
export declare function mapDataViewToBulletRows(parsed: {
    ok: true;
    category?: powerbi.DataViewCategoryColumn;
    values: powerbi.DataViewValueColumns;
}, comparisonFormat?: string, deltaFormat?: string, deltaPositiveColor?: string, deltaNegativeColor?: string, deltaDisplayType?: string, deltaShowPlusMinus?: string, deltaShowBrackets?: string): BulletRow[];
