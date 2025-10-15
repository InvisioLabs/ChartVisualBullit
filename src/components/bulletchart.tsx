// src/components/BulletChart.tsx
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

// Helper functions from JS.txt
const formatAbbr = (n: number): string => {
  const s = n < 0 ? "-" : "";
  let v = Math.abs(n);
  let suf = "";
  if (v >= 1e9) { v /= 1e9; suf = "B"; }
  else if (v >= 1e6) { v /= 1e6; suf = "M"; }
  else if (v >= 1e3) { v /= 1e3; suf = "K"; }
  else { return s + Math.round(v).toString(); }
  const dec = v < 10 ? 1 : 0;
  return s + v.toFixed(dec).replace(/\.0$/, "") + suf;
};

const formatPercent = (n: number): string => {
  return new Intl.NumberFormat('nl-NL', { 
    style: 'percent', 
    minimumFractionDigits: 1, 
    maximumFractionDigits: 1 
  }).format(n);
};

// CSS from CSS.txt converted to React styles
const createStyles = (
  fontFamily: string, 
  actualFontSize: number, 
  actualFontColor: string, 
  targetFontSize: number, 
  targetFontColor: string, 
  deltaPositiveColor: string, 
  deltaNegativeColor: string, 
  layoutSpacing: number, 
  layoutPadding: number, 
  layoutTopSpacing: number, 
  layoutRowGap: number, 
  layoutBarHeight: number
) => `
:root{
  --ink:#222; 
  --pos:${deltaPositiveColor}; 
  --neg:${deltaNegativeColor};

  /* layout */
  --gap:12px;                        /* basis gap (fallback) */
  --pill-h:clamp(160px,32vh,280px);
  --bar-side:32%;
  --lh:14px;                         /* label-regelhoogte */
  --lbl-gap:12px;                    /* afstand labels t.o.v. pill-rand */
  --axis-gap:18px;                   /* ruimte boven maandlabel */
}

/* container-units voor breedte + hoogte (cqw/cqh) */
.bullet-chart{ 
  width:100%; 
  max-width:1100px; 
  margin:0 auto; 
  container-type:size; 
  padding:12px ${layoutPadding}px 10px;
  margin-top:${layoutTopSpacing}px;
  font-family:${fontFamily};
}

*{ box-sizing:border-box }

.bullet-head{ display:flex; justify-content:center; margin-bottom:8px }
.bullet-title{ margin:0; font-size:14px; font-weight:700; color:#333; font-family:${fontFamily} }
.bullet-value{ font-weight:800; font-size:${actualFontSize}px; margin-top:2px; font-family:${fontFamily}; color:${actualFontColor} }

/* HORIZONTALE GAP schaalt met breedte+hoogte
   - CSS route: cqw/cqh
   - JS route: --gap-dyn wordt gezet; wint als aanwezig */
.bullet-grid{
  display:grid;
  grid-auto-flow:column;
  grid-auto-columns:1fr;
  gap: var(--gap-dyn, clamp(2px, calc(12px - 1.10cqw - 0.50cqh), 12px));
  align-items:end;
}

.bullet-col{
  display:grid;
  grid-template-rows: var(--pill-h) auto; /* pil, maand */
  row-gap: var(--axis-gap);
  align-items:end;
  text-align:center;
  min-width:36px;
  overflow:visible;
}

.bullet-month{ font-size:12px; color:#444; }

/* pil */
.pill{ position:relative; height:var(--pill-h) }
.pill .fill{
  position:absolute;
  left:var(--bar-side); right:var(--bar-side);
  top:50%; height:0%;
  border-radius:999px; background:var(--pos); z-index:0;
}

/* labels exact boven/onder rand, gecentreerd */
.mark{
  position:absolute; left:50%;
  font-size:12px; font-weight:700; font-variant-numeric:tabular-nums;
  white-space:nowrap; line-height:var(--lh); color:#222;
  pointer-events:none; z-index:1;
  transform:translateX(-50%); /* Y in px via JS */
  text-align:center;
}
.mark.up{   color:var(--pos) }   /* ACT kleur */
.mark.down{ color:var(--neg) }   /* ACT kleur */
.mark.comp{ color:#111 }         /* COMP altijd zwart */

@media (max-width:620px){
  :root{ --axis-gap:14px }
}

@media (max-width:360px){ 
  .bullet-value{font-size:${Math.max(actualFontSize - 4, 20)}px} 
  .mark{font-size:11px}
}
@media (prefers-contrast: more), (forced-colors: active){
  .mark.up{color:#00a6ff}
  .mark.down{color:#041a25}
  .pill{background:#d9d9d9}
}
`;

function BulletChart(props: BulletChartProps) {
  const { 
    currency, 
    title, 
    valueText, 
    rows, 
    fontFamily = "system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif",
    actualFontSize = 28,
    actualFontColor = "#333333",
    actualUseCustomName = false,
    actualCustomName = "",
    targetFontSize = 12,
    targetFontColor = "#333333",
    targetUseCustomName = false,
    targetCustomName = "",
    deltaPositiveColor = "#2e7d32",
    deltaNegativeColor = "#d32f2f",
    valueFormat = "auto",
    layoutSpacing = 12,
    layoutPadding = 14,
    layoutTopSpacing = 0,
    layoutRowGap = 6,
    layoutBarHeight = 10,
    tooltipService
  } = props;

  const chartRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  // Update dynamic gap based on container size (from JS.txt)
  const updateGapDyn = React.useCallback(() => {
    if (!chartRef.current) return;
    const rect = chartRef.current.getBoundingClientRect();
    let gap = 12 - (rect.width / 100) - (rect.height / 200);
    gap = Math.max(2, Math.min(12, gap));
    chartRef.current.style.setProperty('--gap-dyn', `${gap}px`);
  }, []);

  // Render the bullet chart (based on JS.txt render function)
  const renderChart = React.useCallback(() => {
    if (!gridRef.current || rows.length === 0) return;

    // Calculate global scale (from JS.txt)
    const vals = rows.reduce<number[]>((acc, d) => acc.concat([d.actual, d.target]), []);
    let vMin = Math.min(...vals);
    let vMax = Math.max(...vals);
    if (vMin === vMax) { vMin -= 1; vMax += 1; }
    const range = vMax - vMin;

    const LH = 14;
    const GAP = 12;
    const AXG = 18;
    const PAD = 2;
    const MIN_FILL = 8;

    const chartElements = rows.map((d, index) => {
      const hi = Math.max(d.actual, d.target);
      const lo = Math.min(d.actual, d.target);
      const up = d.actual > d.target;
      const down = d.actual < d.target;

      // Calculate positions (from JS.txt)
      let topPx = (vMax - hi) / range * 200; // Fixed height like in JS.txt
      let botPx = (vMax - lo) / range * 200;

      // Reserve space for labels (from JS.txt)
      const needTop = GAP + 2 * LH;
      const needBot = AXG + 2 * LH;

      if (up || !down) { 
        const minTop = PAD + needTop; 
        if (topPx < minTop) topPx = minTop; 
      }
      if (down || !up) { 
        const maxBot = 200 - PAD - needBot; 
        if (botPx > maxBot) botPx = maxBot; 
      }

      if (botPx - topPx < MIN_FILL) {
        const deficit = MIN_FILL - (botPx - topPx);
        const roomTop = topPx - (PAD + needTop);
        const takeTop = Math.min(deficit / 2, Math.max(0, roomTop));
        topPx -= takeTop;
        const roomBot = (200 - PAD - needBot) - botPx;
        botPx += Math.min(deficit - takeTop, Math.max(0, roomBot));
      }

      topPx = Math.max(PAD, Math.min(topPx, 200 - PAD - MIN_FILL));
      botPx = Math.max(topPx + MIN_FILL, Math.min(botPx, 200 - PAD));

      // Calculate deltas (from JS.txt)
      const dAbs = Math.abs(d.actual - d.target);
      const dPct = d.target === 0 ? 0 : Math.abs((d.actual - d.target) / Math.abs(d.target));

      // Create fill color (from JS.txt)
      let fillColor = '#9aa3ab';
      if (up) fillColor = deltaPositiveColor;
      else if (down) fillColor = deltaNegativeColor;

      // Create marks (from JS.txt)
      const marks: React.ReactElement[] = [];
      
      // Target always shown (from JS.txt)
      const compAtTop = (d.target === hi);
      const compY = compAtTop ? (topPx - GAP) : botPx;
      marks.push(
        <div 
          key="target" 
          className="mark comp" 
          style={{ top: `${compY}px` }}
        >
          {formatAbbr(d.target)}
        </div>
      );

      // Actual and deltas (from JS.txt)
      if (up) {
        const y = topPx - GAP;
        marks.push(
          <div key="actual" className="mark up" style={{ top: `${y}px` }}>
            {formatAbbr(d.actual)}
          </div>,
          <div key="abs" className="mark up" style={{ top: `${y - LH}px` }}>
            {formatAbbr(dAbs)}
          </div>,
          <div key="pct" className="mark up" style={{ top: `${y - 2 * LH}px` }}>
            {formatPercent(dPct)}
          </div>
        );
      } else if (down) {
        let y = botPx;
        const maxY = 200 - 2;
        const overflow = Math.max(0, (y + 2 * LH) - maxY);
        y -= overflow;
        marks.push(
          <div key="actual" className="mark down" style={{ top: `${y}px` }}>
            {formatAbbr(d.actual)}
          </div>,
          <div key="abs" className="mark down" style={{ top: `${y + LH}px` }}>
            {formatAbbr(dAbs)}
          </div>,
          <div key="pct" className="mark down" style={{ top: `${y + 2 * LH}px` }}>
            {formatPercent(dPct)}
          </div>
        );
      } else {
        const y = topPx - GAP;
        marks.push(
          <div key="actual" className="mark comp" style={{ top: `${y}px` }}>
            {formatAbbr(d.actual)}
          </div>,
          <div key="abs" className="mark comp" style={{ top: `${y - LH}px` }}>
            {formatAbbr(0)}
          </div>,
          <div key="pct" className="mark comp" style={{ top: `${y - 2 * LH}px` }}>
            {formatPercent(0)}
          </div>
        );
      }

      return (
        <div key={index} className="bullet-col">
          <div className="pill">
            <div 
              className="fill"
              style={{
                top: `${topPx}px`,
                height: `${botPx - topPx}px`,
                background: fillColor
              }}
            />
            {marks}
          </div>
          <div className="bullet-month">{d.month}</div>
        </div>
      );
    });

    return chartElements;
  }, [rows, deltaPositiveColor, deltaNegativeColor]);

  // Effects (from JS.txt)
  React.useEffect(() => {
    updateGapDyn();
  }, [updateGapDyn]);

  React.useEffect(() => {
    const handleResize = () => {
      updateGapDyn();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [updateGapDyn]);

  return (
    <div className="bullet-chart" ref={chartRef} role="group" aria-labelledby="bullet-title">
      <style>{createStyles(fontFamily, actualFontSize, actualFontColor, targetFontSize, targetFontColor, deltaPositiveColor, deltaNegativeColor, layoutSpacing, layoutPadding, layoutTopSpacing, layoutRowGap, layoutBarHeight)}</style>
      
      <header className="bullet-head">
        <h2 id="bullet-title" className="bullet-title" aria-label={`${currency} ${actualUseCustomName && actualCustomName ? actualCustomName : title}`}>
          {currency} {actualUseCustomName && actualCustomName ? actualCustomName : title}
        </h2>
        <div className="bullet-value" aria-label={`Value ${valueText}`}>
          {valueText}
        </div>
      </header>

      <div className="bullet-grid" ref={gridRef} role="list" aria-live="polite">
        {renderChart()}
      </div>
    </div>
  );
}

export default React.memo(BulletChart);