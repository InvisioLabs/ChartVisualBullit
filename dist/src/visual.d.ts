import powerbi from "powerbi-visuals-api";
import IVisual = powerbi.extensibility.IVisual;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
export declare class Visual implements IVisual {
    private root;
    private reactRoot;
    private host;
    private loc;
    private settings;
    private formattingSettingsService;
    private tooltipService;
    private resizeTimer;
    private lastDataFingerprint;
    private debugLoggingEnabled;
    constructor(options?: VisualConstructorOptions);
    update(options: VisualUpdateOptions): void;
    getFormattingModel(): powerbi.visuals.FormattingModel;
    destroy(): void;
}
export default Visual;
