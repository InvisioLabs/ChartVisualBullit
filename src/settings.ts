/*
 *  Power BI Visualizations
 *
 *  Copyright (c) Microsoft Corporation
 *  All rights reserved.
 *  MIT License
 *
 *  Permission is hereby granted, free of charge, to any person obtaining a copy
 *  of this software and associated documentation files (the "Software"), to deal
 *  in the Software without restriction, including without limitation the rights
 *  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 *  copies of the Software, and to permit persons to whom the Software is
 *  furnished to do so, subject to the following conditions:
 *
 *  The above copyright notice and this permission notice shall be included in
 *  all copies or substantial portions of the Software.
 *
 *  THE SOFTWARE IS PROVIDED *AS IS*, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 *  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 *  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 *  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 *  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 *  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 *  THE SOFTWARE.
 */

"use strict";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";

import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;
import FontPicker = formattingSettings.FontPicker;
import ItemDropdown = formattingSettings.ItemDropdown;
import NumUpDown = formattingSettings.NumUpDown;
import ToggleSwitch = formattingSettings.ToggleSwitch;
import TextInput = formattingSettings.TextInput;
import ColorPicker = formattingSettings.ColorPicker;

/**
 * Font Settings Card
 */
class FontSettingsCard extends FormattingSettingsCard {
    fontFamily = new FontPicker({
        name: "fontFamily",
        displayName: "Font Family",
        value: "Segoe UI, wf_segoe-ui_normal, helvetica, arial, sans-serif"
    });

    valueFormat = new ItemDropdown({
        name: "valueFormat",
        displayName: "Value Format",
        value: { displayName: "Auto (K, M, B)", value: "auto" },
        items: [
            { displayName: "Auto (K, M, B)", value: "auto" },
            { displayName: "Full Number", value: "full" },
            { displayName: "Thousands (K)", value: "thousands" },
            { displayName: "Millions (M)", value: "millions" },
            { displayName: "Billions (B)", value: "billions" }
        ]
    });

    name: string = "fontSettings";
    displayName: string = "Font Settings";
    slices: Array<FormattingSettingsSlice> = [this.fontFamily, this.valueFormat];
}

/**
 * Actual Settings Card
 */
class ActualSettingsCard extends FormattingSettingsCard {
    actualFontSize = new NumUpDown({
        name: "actualFontSize",
        displayName: "Font Size",
        value: 28,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 8
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 72
            }
        }
    });

    actualFontColor = new ColorPicker({
        name: "actualFontColor",
        displayName: "Font Color",
        value: { value: "#333333" }
    });

    actualUseCustomName = new ToggleSwitch({
        name: "actualUseCustomName",
        displayName: "Custom Name",
        value: false
    });

    actualCustomName = new TextInput({
        name: "actualCustomName",
        displayName: "Custom Name",
        value: "",
        placeholder: "Enter custom name"
    });

    name: string = "actualSettings";
    displayName: string = "Actual Value";
    slices: Array<FormattingSettingsSlice> = [this.actualFontSize, this.actualFontColor, this.actualUseCustomName, this.actualCustomName];
}

/**
 * Comparison Settings Card
 */
class ComparisonSettingsCard extends FormattingSettingsCard {
    targetFontSize = new NumUpDown({
        name: "targetFontSize",
        displayName: "Font Size",
        value: 12,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 8
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 72
            }
        }
    });

    targetFontColor = new ColorPicker({
        name: "targetFontColor",
        displayName: "Font Color",
        value: { value: "#333333" }
    });

    targetUseCustomName = new ToggleSwitch({
        name: "targetUseCustomName",
        displayName: "Custom Name",
        value: false
    });

    targetCustomName = new TextInput({
        name: "targetCustomName",
        displayName: "Custom Name",
        value: "",
        placeholder: "Enter custom name"
    });

    name: string = "comparisonSettings";
    displayName: string = "Comparison";
    slices: Array<FormattingSettingsSlice> = [this.targetFontSize, this.targetFontColor, this.targetUseCustomName, this.targetCustomName];
}

/**
 * Range Settings Card
 */
class RangeSettingsCard extends FormattingSettingsCard {
    deltaPositiveColor = new ColorPicker({
        name: "deltaPositiveColor",
        displayName: "Positive Color",
        value: { value: "#2e7d32" }
    });

    deltaNegativeColor = new ColorPicker({
        name: "deltaNegativeColor",
        displayName: "Negative Color",
        value: { value: "#e53935" }
    });

    deltaDisplayType = new ItemDropdown({
        name: "deltaDisplayType",
        displayName: "Display Type",
        value: { displayName: "Both", value: "both" },
        items: [
            { displayName: "Both", value: "both" },
            { displayName: "Absolute", value: "absolute" },
            { displayName: "Percentage", value: "percentage" }
        ]
    });

    deltaShowPlusMinus = new ItemDropdown({
        name: "deltaShowPlusMinus",
        displayName: "Show Plus & Minus",
        value: { displayName: "Off", value: "off" },
        items: [
            { displayName: "Off", value: "off" },
            { displayName: "On", value: "on" }
        ]
    });

    deltaShowBrackets = new ItemDropdown({
        name: "deltaShowBrackets",
        displayName: "Show Brackets",
        value: { displayName: "Off", value: "off" },
        items: [
            { displayName: "Off", value: "off" },
            { displayName: "On", value: "on" },
            { displayName: "> 0", value: "positive" },
            { displayName: "< 0", value: "negative" }
        ]
    });

    name: string = "rangeSettings";
    displayName: string = "Range Colors";
    slices: Array<FormattingSettingsSlice> = [
        this.deltaPositiveColor, 
        this.deltaNegativeColor, 
        this.deltaDisplayType,
        this.deltaShowPlusMinus,
        this.deltaShowBrackets
    ];
}

/**
* Layout Settings Card
*/
class LayoutSettingsCard extends FormattingSettingsCard {
    layoutSpacing = new NumUpDown({
        name: "layoutSpacing",
        displayName: "Spacing",
        value: 12,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 0
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 50
            }
        }
    });

    layoutPadding = new NumUpDown({
        name: "layoutPadding",
        displayName: "Padding",
        value: 14,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 0
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 50
            }
        }
    });

    layoutTopSpacing = new NumUpDown({
        name: "layoutTopSpacing",
        displayName: "Top Spacing",
        value: 0,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 0
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 100
            }
        }
    });

    layoutRowGap = new NumUpDown({
        name: "layoutRowGap",
        displayName: "Row Gap",
        value: 6,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 0
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 50
            }
        }
    });

    layoutBarHeight = new NumUpDown({
        name: "layoutBarHeight",
        displayName: "Bar Height",
        value: 10,
        options: {
            minValue: {
                type: powerbi.visuals.ValidatorType.Min,
                value: 5
            },
            maxValue: {
                type: powerbi.visuals.ValidatorType.Max,
                value: 30
            }
        }
    });

    name: string = "layoutSettings";
    displayName: string = "Layout";
    slices: Array<FormattingSettingsSlice> = [this.layoutSpacing, this.layoutPadding, this.layoutTopSpacing, this.layoutRowGap, this.layoutBarHeight];
}

/**
* visual settings model class
*
*/
export class VisualFormattingSettingsModel extends FormattingSettingsModel {
    // Create formatting settings model formatting cards
    fontSettingsCard = new FontSettingsCard();
    actualSettingsCard = new ActualSettingsCard();
    comparisonSettingsCard = new ComparisonSettingsCard();
    rangeSettingsCard = new RangeSettingsCard();
    layoutSettingsCard = new LayoutSettingsCard();

    cards = [
        this.fontSettingsCard,
        this.actualSettingsCard,
        this.comparisonSettingsCard,
        this.rangeSettingsCard,
        this.layoutSettingsCard
    ];
}
