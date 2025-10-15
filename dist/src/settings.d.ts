import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;
/**
 * Font Settings Card
 */
declare class FontSettingsCard extends FormattingSettingsCard {
    fontFamily: formattingSettings.FontPicker;
    valueFormat: formattingSettings.ItemDropdown;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
/**
 * Actual Settings Card
 */
declare class ActualSettingsCard extends FormattingSettingsCard {
    actualFontSize: formattingSettings.NumUpDown;
    actualFontColor: formattingSettings.ColorPicker;
    actualUseCustomName: formattingSettings.ToggleSwitch;
    actualCustomName: formattingSettings.TextInput;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
/**
 * Comparison Settings Card
 */
declare class ComparisonSettingsCard extends FormattingSettingsCard {
    targetFontSize: formattingSettings.NumUpDown;
    targetFontColor: formattingSettings.ColorPicker;
    targetUseCustomName: formattingSettings.ToggleSwitch;
    targetCustomName: formattingSettings.TextInput;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
/**
 * Range Settings Card
 */
declare class RangeSettingsCard extends FormattingSettingsCard {
    deltaPositiveColor: formattingSettings.ColorPicker;
    deltaNegativeColor: formattingSettings.ColorPicker;
    deltaDisplayType: formattingSettings.ItemDropdown;
    deltaShowPlusMinus: formattingSettings.ItemDropdown;
    deltaShowBrackets: formattingSettings.ItemDropdown;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
/**
* Layout Settings Card
*/
declare class LayoutSettingsCard extends FormattingSettingsCard {
    layoutSpacing: formattingSettings.NumUpDown;
    layoutPadding: formattingSettings.NumUpDown;
    layoutTopSpacing: formattingSettings.NumUpDown;
    layoutRowGap: formattingSettings.NumUpDown;
    layoutBarHeight: formattingSettings.NumUpDown;
    name: string;
    displayName: string;
    slices: Array<FormattingSettingsSlice>;
}
/**
* visual settings model class
*
*/
export declare class VisualFormattingSettingsModel extends FormattingSettingsModel {
    fontSettingsCard: FontSettingsCard;
    actualSettingsCard: ActualSettingsCard;
    comparisonSettingsCard: ComparisonSettingsCard;
    rangeSettingsCard: RangeSettingsCard;
    layoutSettingsCard: LayoutSettingsCard;
    cards: (FontSettingsCard | ActualSettingsCard | ComparisonSettingsCard | RangeSettingsCard | LayoutSettingsCard)[];
}
export {};
