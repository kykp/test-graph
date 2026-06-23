import * as echarts from "echarts";
import type { EChartsOption } from "echarts";
import { sampleData, type ChartData } from "./data";

const colors = {
  cost: "#E5C04B",
  costFill: "rgba(245, 224, 137, 0.55)",
  cpa: "#4A90E2",
  roi: "#2E7D32",
  conversions: "#C026D3",
};

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return value.toString();
  return value.toFixed(2);
}

function buildOption(data: ChartData): EChartsOption {
  const dates = data.cost.map((p) => p.date);

  return {
    animationDuration: 800,
    animationEasing: "cubicOut",
    grid: {
      left: 12,
      right: 16,
      top: 24,
      bottom: 18,
      containLabel: false,
    },
    xAxis: {
      type: "category",
      data: dates,
      boundaryGap: true,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      splitLine: { show: false },
    },
    // Four independent y-axes, all hidden (axis chrome is drawn by the frame)
    yAxis: [
      { type: "value", show: false, scale: true }, // cost
      { type: "value", show: false, scale: true, min: 0, max: 5 }, // cpa
      { type: "value", show: false, scale: true }, // roi
      { type: "value", show: false, scale: true }, // conversions
    ],
    tooltip: {
      trigger: "axis",
      backgroundColor: "transparent",
      borderWidth: 0,
      padding: 0,
      extraCssText: "box-shadow: none;",
      axisPointer: { type: "none" },
      formatter: (params: unknown) => {
        const arr = params as Array<{ axisValue: string; dataIndex: number }>;
        if (!arr.length) return "";
        const i = arr[0].dataIndex;
        const date = arr[0].axisValue;
        const rows = [
          { label: "Cost", value: data.cost[i].value, color: colors.cost },
          { label: "CPA", value: data.cpa[i].value, color: colors.cpa },
          { label: "ROI confirmed", value: data.roi[i].value, color: colors.roi },
          { label: "Conversions", value: data.conversions[i].value, color: colors.conversions },
        ]
          .map(
            (r) =>
              `<div class="chart-tooltip-row"><span class="chart-tooltip-dot" style="background:${r.color}"></span><span>${r.label}:</span><span class="chart-tooltip-value">${formatNumber(r.value)}</span></div>`
          )
          .join("");
        return `<div class="chart-tooltip"><div class="chart-tooltip-date">${date}</div>${rows}</div>`;
      },
    },
    series: [
      {
        name: "Cost",
        type: "line",
        yAxisIndex: 0,
        smooth: true,
        showSymbol: false,
        symbol: "circle",
        symbolSize: 10,
        lineStyle: { color: colors.cost, width: 2 },
        itemStyle: { color: colors.cost, borderColor: "#fff", borderWidth: 2 },
        areaStyle: { color: colors.costFill },
        emphasis: { focus: "series", scale: false },
        data: data.cost.map((p) => p.value),
        z: 1,
      },
      {
        name: "CPA",
        type: "bar",
        yAxisIndex: 1,
        barWidth: 24,
        itemStyle: {
          color: colors.cpa,
          borderRadius: [3, 3, 0, 0],
        },
        emphasis: { focus: "series" },
        data: data.cpa.map((p) => p.value),
        z: 2,
      },
      {
        name: "ROI confirmed",
        type: "line",
        yAxisIndex: 2,
        smooth: 0.6,
        showSymbol: false,
        symbol: "circle",
        symbolSize: 10,
        lineStyle: { color: colors.roi, width: 5 },
        itemStyle: { color: colors.roi, borderColor: "#fff", borderWidth: 2 },
        emphasis: { focus: "series", scale: false },
        data: data.roi.map((p) => p.value),
        z: 3,
      },
      {
        name: "Conversions",
        type: "line",
        yAxisIndex: 3,
        smooth: false,
        showSymbol: true,
        symbol: "rect",
        symbolSize: 10,
        lineStyle: { color: colors.conversions, width: 2 },
        itemStyle: { color: colors.conversions },
        emphasis: { focus: "series", scale: false },
        data: data.conversions.map((p) => p.value),
        z: 4,
      },
    ],
  };
}

export function renderChart(target: HTMLElement, data: ChartData = sampleData) {
  const chart = echarts.init(target);
  chart.setOption(buildOption(data));
  const handleResize = () => chart.resize();
  window.addEventListener("resize", handleResize);
  return {
    update(next: ChartData) {
      chart.setOption(buildOption(next));
    },
    dispose() {
      window.removeEventListener("resize", handleResize);
      chart.dispose();
    },
  };
}

const el = document.getElementById("chart");
if (el) renderChart(el, sampleData);
