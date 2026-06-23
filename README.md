# Multi-series chart (area · bar · spline · line)

Reproduction of a combined chart that renders **4 independent time-series** on a single canvas:

| Series           | Type    | Visual                            |
|------------------|---------|-----------------------------------|
| `cost`           | area    | soft yellow filled spline         |
| `cpa`            | bar     | small blue columns                |
| `roi`            | spline  | thick smooth green line           |
| `conversions`    | line    | sharp magenta polyline + squares  |

Each series sits on its **own hidden y-axis**, so wildly different scales (percent, dollars, counts) coexist without distorting one another. A unified tooltip displays the date and every series' value at the hovered x-tick.

Built with [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Apache ECharts](https://echarts.apache.org/).

## Run locally

```bash
npm install
npm run dev
```

Open the printed URL (usually <http://localhost:5173>).

## Build for production

```bash
npm run build
npm run preview
```

## Plug in your own 4 series

The chart is initialised from a single `ChartData` object:

```ts
import { renderChart } from "./src";

const data = {
  cost: [
    { date: "07.06.2026", value: 0 },
    { date: "08.06.2026", value: 12.4 },
    // ...one entry per x-tick
  ],
  cpa:         [/* { date, value }, ... */],
  roi:         [/* { date, value }, ... */],
  conversions: [/* { date, value }, ... */],
};

const el = document.getElementById("chart")!;
renderChart(el, data);
```

Rules of thumb:

1. **All four arrays must have the same length** and the same `date` values in the same order — they share the x-axis.
2. `date` is rendered as-is in the tooltip header, so format it the way you want it displayed (e.g. `"13.06.2026"`).
3. Numeric `value`s can be any range — each series gets its own y-axis, so a `roi` of `161.47` and a `cpa` of `1.23` are both fine.

The default sample lives in [`src/data.ts`](src/data.ts) — replace it (or pass your own object to `renderChart`) to point the chart at real data.

## File map

```
index.html        – page chrome (pink frame, "Tdy" axis stub, pencil button)
src/style.css     – frame + tooltip styling
src/main.ts       – ECharts option builder + renderChart()
src/data.ts       – ChartData type and a sample dataset
src/index.ts      – public re-exports
```

## Customising visuals

Colours are centralised at the top of `src/main.ts`:

```ts
const colors = {
  cost: "#E5C04B",
  costFill: "rgba(245, 224, 137, 0.55)",
  cpa: "#4A90E2",
  roi: "#2E7D32",
  conversions: "#C026D3",
};
```

Tooltip markup is plain HTML produced in the `tooltip.formatter`; styles live in `src/style.css` under `.chart-tooltip*`.
