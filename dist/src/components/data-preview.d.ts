import React from "react";
import powerbi from "powerbi-visuals-api";
interface DataPreviewProps {
    category?: powerbi.DataViewCategoryColumn;
    values: powerbi.DataViewValueColumns;
}
export declare const DataPreview: React.FC<DataPreviewProps>;
export {};
