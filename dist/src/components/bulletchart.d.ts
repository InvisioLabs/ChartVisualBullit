import * as React from "react";
export type BulletRow = {
    month: string;
    actual: number;
    target: number;
    tooltipData?: any;
};
export interface BulletChartProps {
    currency: string;
    title: string;
    valueText: string;
    rows: BulletRow[];
    fontFamily?: string;
    actualFontSize?: number;
    actualFontColor?: string;
    actualUseCustomName?: boolean;
    actualCustomName?: string;
    targetFontSize?: number;
    targetFontColor?: string;
    targetUseCustomName?: boolean;
    targetCustomName?: string;
    deltaPositiveColor?: string;
    deltaNegativeColor?: string;
    valueFormat?: string;
    layoutSpacing?: number;
    layoutPadding?: number;
    layoutTopSpacing?: number;
    layoutRowGap?: number;
    layoutBarHeight?: number;
    tooltipService?: any;
}
declare function BulletChart(props: BulletChartProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof BulletChart>;
export default _default;
