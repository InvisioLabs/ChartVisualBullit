import powerbi from "powerbi-visuals-api";
import type { BulletRow } from "../components/bulletchart";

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
      if (Math.abs(value) >= 1000000000) return (value / 1000000000).toFixed(1) + "B";
      if (Math.abs(value) >= 1000000) return (value / 1000000).toFixed(1) + "M";
      if (Math.abs(value) >= 1000) return (value / 1000).toFixed(1) + "K";
      return value.toFixed(0);
  }
}

export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : -100;
  return ((current - previous) / previous) * 100;
}

export function mapDataViewToBulletRows(
  parsed: { ok: true; category?: powerbi.DataViewCategoryColumn; values: powerbi.DataViewValueColumns },
  comparisonFormat: string = "",
  deltaFormat: string = "",
  deltaPositiveColor: string = "#2e7d32",
  deltaNegativeColor: string = "#d32f2f",
  deltaDisplayType: string = "both",
  deltaShowPlusMinus: string = "off",
  deltaShowBrackets: string = "off"
): BulletRow[] {
  const { values } = parsed;
  const actualMeasure = values.find(v => v.source?.roles?.actual);
  const comparisonMeasures = values.filter(v => v.source?.roles?.comparison);
  
  if (!actualMeasure) return [];
  
  // If no comparison measures, use a default target value
  const hasComparison = comparisonMeasures.length > 0;

  const rows: BulletRow[] = [];

  // If we have categories (months), create rows for each category
  if (parsed.category && parsed.category.values) {
    parsed.category.values.forEach((categoryValue, index) => {
      const actualValue = actualMeasure.values?.[index] as number || 0;
      const comparisonValue = hasComparison 
        ? (comparisonMeasures[0]?.values?.[index] as number || 0)
        : actualValue * 0.8; // Default target as 80% of actual if no comparison
      
      const tooltipData = {
        title: categoryValue.toString(),
        actual: actualValue,
        target: comparisonValue,
        formattedActual: formatNumber(actualValue, comparisonFormat || "auto"),
        formattedTarget: formatNumber(comparisonValue, comparisonFormat || "auto"),
      };

      rows.push({
        month: categoryValue.toString(),
        actual: actualValue,
        target: comparisonValue,
        tooltipData
      });
    });
  } else {
    // Single row without categories
    const actualValue = (actualMeasure.values?.[0] as number) || 0;
    const comparisonValue = hasComparison 
      ? (comparisonMeasures[0]?.values?.[0] as number || 0)
      : actualValue * 0.8; // Default target as 80% of actual if no comparison
    
    const tooltipData = {
      title: "Value",
      actual: actualValue,
      target: comparisonValue,
      formattedActual: formatNumber(actualValue, comparisonFormat || "auto"),
      formattedTarget: formatNumber(comparisonValue, comparisonFormat || "auto"),
    };

    rows.push({
      month: "Value",
      actual: actualValue,
      target: comparisonValue,
      tooltipData
    });
  }

  return rows;
}