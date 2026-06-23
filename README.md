# Multi-series chart

Combined chart that renders **4 independent time-series** on one canvas:

| Series         | Type   | Visual                            |
|----------------|--------|-----------------------------------|
| `cost`         | area   | soft yellow filled spline         |
| `cpa`          | bar    | small blue columns                |
| `roi`          | spline | thick smooth green line           |
| `conversions`  | line   | sharp magenta polyline + squares  |

Each series has its own hidden y-axis, so percentages, dollars and counts can share the canvas without interfering. A single tooltip shows the date and every value at the hovered x-tick.

Stack: [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Apache ECharts](https://echarts.apache.org/).

## Requirements

- Node.js 18+ (Node 20 LTS recommended)
- npm 9+

## Run locally

```bash
git clone git@github.com:kykp/test-graph.git
cd test-graph
npm install
npm run dev
```

Then open the URL printed by Vite (default: <http://localhost:5173>).

## Build for production

```bash
npm run build      # type-check + bundle into ./dist
npm run preview    # serve the built bundle locally
```

## Initialise with your own 4 series

The chart is driven by a single `ChartData` object passed to `renderChart`.

```ts
import { renderChart, type ChartData } from "./src";

const data: ChartData = {
  cost: [
    { date: "07.06.2026", value: 0 },
    { date: "08.06.2026", value: 12.4 },
    { date: "09.06.2026", value: 28.7 },
    { date: "10.06.2026", value: 41.2 },
    { date: "11.06.2026", value: 50.1 },
    { date: "12.06.2026", value: 44.36 },
    { date: "13.06.2026", value: 55.65 },
    { date: "14.06.2026", value: 62.9 },
  ],
  cpa:         [/* same shape: { date, value } */],
  roi:         [/* same shape */],
  conversions: [/* same shape */],
};

const el = document.getElementById("chart")!;
renderChart(el, data);
```

Rules:

1. All four arrays must have the same length and the same `date` values in the same order — they share the x-axis.
2. `date` is rendered as-is in the tooltip header, so format it the way you want it displayed (e.g. `"13.06.2026"`).
3. Numeric `value`s can be any range — each series has its own y-axis.

The default sample lives in `src/data.ts`. Replace it (or pass your own object to `renderChart`) to render real data.

## Project layout

```
index.html        page chrome (frame, "Tdy" axis stub, pencil button)
src/style.css     frame and tooltip styling
src/main.ts       ECharts option builder + renderChart()
src/data.ts       ChartData type and the sample dataset
src/index.ts      public re-exports
```

## Customising colours

Colours live at the top of `src/main.ts`:

```ts
const colors = {
  cost: "#E5C04B",
  costFill: "rgba(245, 224, 137, 0.55)",
  cpa: "#4A90E2",
  roi: "#2E7D32",
  conversions: "#C026D3",
};
```

Tooltip markup is plain HTML produced by `tooltip.formatter`; styles live in `src/style.css` under the `.chart-tooltip*` selectors.
