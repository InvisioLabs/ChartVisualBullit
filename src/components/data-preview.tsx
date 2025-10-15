import React from "react";
import powerbi from "powerbi-visuals-api";

interface DataPreviewProps {
  category?: powerbi.DataViewCategoryColumn;
  values: powerbi.DataViewValueColumns;
}

const getMeasureLabel = (column: powerbi.DataViewValueColumn, index: number) => {
  return column?.source?.displayName || column?.source?.queryName || `Measure ${index + 1}`;
};

const formatValue = (value: powerbi.PrimitiveValue | undefined) => {
  if (value === null || value === undefined) {
    return "(no value)";
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  return String(value);
};

export const DataPreview: React.FC<DataPreviewProps> = ({ category, values }) => {
  const firstCategoryValue = category?.values?.[0];
  const categoryDisplay =
    firstCategoryValue === undefined || firstCategoryValue === null
      ? "(not provided)"
      : formatValue(firstCategoryValue);

  return (
    <div className="data-preview">
      <div className="data-preview__heading">Data preview</div>
      <div className="data-preview__row">
        <span className="data-preview__label">Category:</span>
        <span className="data-preview__value">{categoryDisplay}</span>
      </div>
      <div className="data-preview__measures">
        {values.map((column, index) => (
          <div className="data-preview__measure" key={index}>
            <span className="data-preview__label">{getMeasureLabel(column, index)}:</span>
            <span className="data-preview__value">{formatValue(column?.values?.[0])}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
