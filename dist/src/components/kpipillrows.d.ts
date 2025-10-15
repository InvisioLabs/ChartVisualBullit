import * as React from "react";
export type KpiRow = {
    left: string;
    deltaText: string;
    deltaPct: number;
    tooltipData?: any;
};
export interface KpiPillProps {
    currency: string;
    title: string;
    valueText: string;
    rows: KpiRow[];
    fontFamily?: string;
    actualFontSize?: number;
    actualFontColor?: string;
    actualUseCustomName?: boolean;
    actualCustomName?: string;
    comparisonFontSize?: number;
    comparisonFontColor?: string;
    comparisonUseCustomName?: boolean;
    comparisonCustomName?: string;
    deltaPositiveColor?: string;
    deltaNegativeColor?: string;
    valueFormat?: string;
    layoutSpacing?: number;
    layoutPadding?: number;
    layoutTopSpacing?: number;
    layoutRowGap?: number;
    layoutPillHeight?: number;
    tooltipService?: any;
}
declare function KpiPillRows(props: KpiPillProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof KpiPillRows>;
export default _default;
