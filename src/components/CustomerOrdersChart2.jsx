import React, { useState } from "react";
import "./css/CustomerOrdersChart2.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./css/CustomerOrdersChart2.css";
import { Imports, Revenues } from "./icons/icons";
const ordersData = [
  { month: "يناير", value: 28 },
  { month: "فبراير", value: 10 },
  { month: "مارس", value: 45 },
  { month: "أبريل", value: 38 },
  { month: "مايو", value: 15 },
  { month: "يونيو", value: 30 },
  { month: "يوليو", value: 35 },
  { month: "أغسطس", value: 28 },
  { month: "سبتمبر", value: 8 },
];

export default function CustomerOrdersChart2() {
  const [activeTab, setActiveTab] = useState("revenues");

  return (
    <div className="Gside bg-white rounded-2xl p-6 shadow-sm none" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">تقارير الاستخدامات</h2>
          <p className="text-gray-400 text-sm">نظرة عامة على الأرباح السنوية</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-3">
          <button
            onClick={() => setActiveTab("revenues")}
            className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
              activeTab === "revenues"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-300 text-gray-500"
            }`}
          >
            <Revenues />
            الإيرادات
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
              activeTab === "orders"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-300 text-gray-500"
            }`}
          >
            <Imports />
            الواردات
          </button>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={ordersData}
          barSize={30}
          margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
        >
          <CartesianGrid vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 14 }} />
          <YAxis
            tickFormatter={(v) => `${v} ألف`}
            tick={{ fontSize: 12 }}
            width={50}
          />
          <Tooltip
            formatter={(v) => `${v} ألف`}
            labelFormatter={(label) => `${label}`}
          />
          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
            fill="#d6e0f5"
            activeBar={{ fill: "#003f8a" }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
