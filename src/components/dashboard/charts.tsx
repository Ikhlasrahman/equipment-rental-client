"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Colours from the Halation theme (globals.css --chart-1 … --chart-5)
export const CHART_COLORS = ["#4F5BDB", "#8ED8D2", "#B8C2FF", "#1D7A70", "#8A5A12", "#B8325A"];

const axis = { stroke: "#5B6586", fontSize: 12, tickLine: false, axisLine: false };
const tooltipStyle = { borderRadius: 16, border: "none", boxShadow: "0 18px 40px rgba(79,91,219,.18)" };

type Row = Record<string, string | number>;

export function MonthlyBarChart({ data, dataKey, label, money }: { data: Row[]; dataKey: string; label: string; money?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} stroke="#EEF1FF" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} allowDecimals={false} width={money ? 64 : 32} tickFormatter={(v) => (money ? `৳${Number(v).toLocaleString()}` : String(v))} />
        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ fill: "rgba(79,91,219,.06)" }}
          formatter={(v) => [money ? `৳${Number(v).toLocaleString()}` : v, label]}
        />
        <Bar dataKey={dataKey} name={label} fill={CHART_COLORS[0]} radius={[10, 10, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MonthlyAreaChart({ data, dataKey, label, money }: { data: Row[]; dataKey: string; label: string; money?: boolean }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
        <defs>
          <linearGradient id={`fill-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART_COLORS[1]} stopOpacity={0.7} />
            <stop offset="100%" stopColor={CHART_COLORS[1]} stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#EEF1FF" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} allowDecimals={false} width={money ? 64 : 32} tickFormatter={(v) => (money ? `৳${Number(v).toLocaleString()}` : String(v))} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => [money ? `৳${Number(v).toLocaleString()}` : v, label]} />
        <Area type="monotone" dataKey={dataKey} name={label} stroke={CHART_COLORS[3]} strokeWidth={2.5} fill={`url(#fill-${dataKey})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({ data, nameKey, valueKey }: { data: Row[]; nameKey: string; valueKey: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius="55%" outerRadius="80%" paddingAngle={3} stroke="none">
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="circle" formatter={(value) => <span className="text-sm capitalize text-foreground">{value}</span>} />
      </PieChart>
    </ResponsiveContainer>
  );
}
