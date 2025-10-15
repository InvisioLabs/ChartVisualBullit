// Load styles when bundled; ignore in Node test runtime
declare const require: any;
try { require("./../style/visual.less"); } catch {}
import powerbi from "powerbi-visuals-api";
import IVisual = powerbi.extensibility.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;

import * as React from "react";
import { createRoot } from "react-dom/client";
import BulletChart, { BulletRow } from "./components/bulletchart";
import { Landing } from "./components/landing";
import { parseDataView } from "./data/parseDataView";
import { mapDataViewToBulletRows } from "./data/mapDataViewToBulletRows";
import { VisualFormattingSettingsModel } from "./settings";
import { FormattingSettingsService } from "powerbi-visuals-utils-formattingmodel";
// Tooltip service will be implemented using native Power BI tooltip service

// Helper function to format numbers with appropriate suffixes
function formatNumber(value: number, format: string = "auto"): string {
    switch (format) {
        case "full":
            return value.toFixed(0);
        case "thousands":
            return (value / 1000).toFixed(1) + "K";
        case "millions":
            return (value / 1000000).toFixed(1) + "M";
        case "billions":
            return (value / 1000000000).toFixed(1) + "B";
        case "auto":
        default:
            if (Math.abs(value) >= 1000000000) {
                return (value / 1000000000).toFixed(1) + "B";
            } else if (Math.abs(value) >= 1000000) {
                return (value / 1000000).toFixed(1) + "M";
            } else if (Math.abs(value) >= 1000) {
                return (value / 1000).toFixed(1) + "K";
            }
            return value.toFixed(0);
    }
}

// Helper function to calculate percentage change
function calculatePercentageChange(current: number, previous: number): number {
    if (previous === 0) return current > 0 ? 100 : -100;
    return ((current - previous) / previous) * 100;
}

// Map Power BI DataView to KpiRow data

export class Visual implements IVisual {
    private root: HTMLElement;
    private reactRoot: any;
    private host: powerbi.extensibility.IVisualHost;
    private loc: powerbi.extensibility.ILocalizationManager;
    private settings: VisualFormattingSettingsModel;
    private formattingSettingsService: FormattingSettingsService;
    private tooltipService: any;
    private resizeTimer: number | undefined;
    private lastDataFingerprint: string | undefined;
    private debugLoggingEnabled: boolean = false;

    constructor(options?: VisualConstructorOptions) {
        this.root = options?.element || document.createElement('div');
        this.root.classList.add("bullet-chart-visual-root");
        this.host = options?.host!;
        this.loc = (this.host as any).createLocalizationManager();
        this.reactRoot = createRoot(this.root);
        this.settings = new VisualFormattingSettingsModel();
        this.formattingSettingsService = new FormattingSettingsService(this.loc);
        this.tooltipService = (this.host as any).tooltipService;
        console.log("Tooltip service initialized:", this.tooltipService);

        // Debounced resize observer: throttle update to reduce layout churn
        const debouncedResize = () => {
            if (this.resizeTimer !== undefined) { clearTimeout(this.resizeTimer); }
            this.resizeTimer = window.setTimeout(() => {
                // Force a re-render using last known options via host; Power BI will call update on resize.
                // No-op here; the debounce prevents rapid style recalcs when container is bouncing.
            }, 120); // 120ms selected to balance responsiveness vs. thrash
        };
        try {
            new ResizeObserver(debouncedResize).observe(this.root);
        } catch {}
    }

    public update(options: VisualUpdateOptions): void {
        const t0 = performance.now();
        // Load settings using modern FormattingSettingsService
        this.settings = this.formattingSettingsService.populateFormattingSettingsModel(VisualFormattingSettingsModel, options.dataViews?.[0]);
        
        const dv = options.dataViews?.[0];
        const parsed = parseDataView(dv);

        // Fingerprint data to avoid unnecessary re-map/renders
        try {
            const fp = JSON.stringify({
                cat: parsed.ok ? parsed.category?.values?.length : 0,
                vals: parsed.ok ? parsed.values.map(v => v.values?.[0]) : []
            });
            if (fp === this.lastDataFingerprint) {
                console.log("update(skipped - same data)", Math.round(performance.now() - t0), "ms");
                return;
            }
            this.lastDataFingerprint = fp;
        } catch {}

        // Get font family and format settings from settings
        const fontFamily = this.settings.fontSettingsCard.fontFamily.value || "Segoe UI, wf_segoe-ui_normal, helvetica, arial, sans-serif";
        const valueFormat = String(this.settings.fontSettingsCard.valueFormat.value?.value || "auto");
        
        // Actual settings
        const actualFontSize = this.settings.actualSettingsCard.actualFontSize.value || 28;
        const actualFontColor = this.settings.actualSettingsCard.actualFontColor.value?.value || "#333333";
        const actualUseCustomName = this.settings.actualSettingsCard.actualUseCustomName.value || false;
        const actualCustomName = this.settings.actualSettingsCard.actualCustomName.value || "";
        
        // Comparison settings
        const comparisonFontSize = this.settings.comparisonSettingsCard.targetFontSize.value || 12;
        const comparisonFontColor = this.settings.comparisonSettingsCard.targetFontColor.value?.value || "#333333";
        const comparisonUseCustomName = this.settings.comparisonSettingsCard.targetUseCustomName.value || false;
        const comparisonCustomName = this.settings.comparisonSettingsCard.targetCustomName.value || "";
        
        // Range settings
        const deltaPositiveColor = this.settings.rangeSettingsCard.deltaPositiveColor.value?.value || "#2e7d32";
        const deltaNegativeColor = this.settings.rangeSettingsCard.deltaNegativeColor.value?.value || "#e53935";
        const deltaDisplayType = String(this.settings.rangeSettingsCard.deltaDisplayType.value?.value || "both");
        const deltaShowPlusMinus = String(this.settings.rangeSettingsCard.deltaShowPlusMinus.value?.value || "off");
        const deltaShowBrackets = String(this.settings.rangeSettingsCard.deltaShowBrackets.value?.value || "off");
        
        // Layout settings
        const layoutSpacing = this.settings.layoutSettingsCard.layoutSpacing.value || 12;
        const layoutPadding = this.settings.layoutSettingsCard.layoutPadding.value || 14;
        const layoutTopSpacing = this.settings.layoutSettingsCard.layoutTopSpacing.value || 0;
        const layoutRowGap = this.settings.layoutSettingsCard.layoutRowGap.value || 6;
        const layoutBarHeight = this.settings.layoutSettingsCard.layoutBarHeight.value || 10;

        // Show landing page if no valid data
        if (!parsed.ok) {
            console.log('Landing reason:', parsed.reason);
            this.reactRoot.render(
                React.createElement(Landing, { 
                    localizationManager: this.loc, 
                    host: this.host 
                })
            );
            console.log("update(render landing)", Math.round(performance.now() - t0), "ms");
            return;
        }

        // Map DataView to BulletRow data
        const rows = mapDataViewToBulletRows(
            parsed, 
            valueFormat, 
            valueFormat,
            deltaPositiveColor,
            deltaNegativeColor,
            deltaDisplayType,
            deltaShowPlusMinus,
            deltaShowBrackets
        );
        if (this.debugLoggingEnabled) {
            const filtered = rows.filter(r => isNaN(r.actual) || isNaN(r.target));
            if (filtered.length > 0) {
                console.warn(`[DEBUG] ${filtered.length} rows filtered due to NaN values`);
            }
        }
        
        // If no valid rows could be mapped, show landing page
        if (rows.length === 0) {
            console.log('No valid Bullet Chart rows could be mapped from data');
            this.reactRoot.render(
                React.createElement(Landing, { 
                    localizationManager: this.loc, 
                    host: this.host 
                })
            );
            console.log("update(no rows -> landing)", Math.round(performance.now() - t0), "ms");
            return;
        }

        // Get the actual measure for the main value display
        const actualMeasure = parsed.values.find(v => v.source?.roles?.actual);
        const actualValue = actualMeasure?.values?.[0] as number || 0;
        
        // Get category name for title
        const categoryName = parsed.category?.source?.displayName || "Bullet Chart";
        
        // Get currency symbol (could be made configurable later)
        const currency = "€";

            this.reactRoot.render(
                React.createElement(BulletChart, {
                    currency: currency,
                    title: categoryName,
                    valueText: formatNumber(actualValue, valueFormat),
                    rows: rows,
                    fontFamily: fontFamily,
                    actualFontSize: actualFontSize,
                    actualFontColor: actualFontColor,
                    actualUseCustomName: actualUseCustomName,
                    actualCustomName: actualCustomName,
                    targetFontSize: comparisonFontSize,
                    targetFontColor: comparisonFontColor,
                    targetUseCustomName: comparisonUseCustomName,
                    targetCustomName: comparisonCustomName,
                    deltaPositiveColor: deltaPositiveColor,
                    deltaNegativeColor: deltaNegativeColor,
                    valueFormat: valueFormat,
                    layoutSpacing: layoutSpacing,
                    layoutPadding: layoutPadding,
                    layoutTopSpacing: layoutTopSpacing,
                    layoutRowGap: layoutRowGap,
                    layoutBarHeight: layoutBarHeight,
                    tooltipService: this.tooltipService
                })
            );
        console.log("update(render rows)", Math.round(performance.now() - t0), "ms");
    }

    public getFormattingModel(): powerbi.visuals.FormattingModel {
        return this.formattingSettingsService.buildFormattingModel(this.settings);
    }

    public destroy(): void {
        this.reactRoot.unmount();
    }
}

export default Visual;