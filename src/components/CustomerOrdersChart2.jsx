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

// دالة لتحويل أسماء الأشهر الإنجليزية إلى العربية
const getArabicMonthName = (dateStr) => {
  const [year, month] = dateStr.split('-');
  const monthNames = {
    '01': 'يناير',
    '02': 'فبراير',
    '03': 'مارس',
    '04': 'أبريل',
    '05': 'مايو',
    '06': 'يونيو',
    '07': 'يوليو',
    '08': 'أغسطس',
    '09': 'سبتمبر',
    '10': 'أكتوبر',
    '11': 'نوفمبر',
    '12': 'ديسمبر'
  };
  return monthNames[month] || month;
};

export default function CustomerOrdersChart2({ 
  salesTotal = 0, 
  purchasesTotal = 0,
  months = [] 
}) {
  const [activeTab, setActiveTab] = useState("revenues");

  // إذا لم توجد بيانات شهرية، نعرض رسالة
  if (!months || months.length === 0) {
    return (
      <div className="Gside bg-white rounded-2xl p-6 shadow-sm none" dir="rtl">
        <p>لا توجد بيانات شهرية</p>
      </div>
    );
  }

  // إعداد بيانات المبيعات فقط
  const salesData = months.map(item => ({
    month: getArabicMonthName(item.month),
    value: Number(item.sales.totals.total_price) || 0,
    originalMonth: item.month,
    label: "المبيعات"
  }));

  // إعداد بيانات المشتريات فقط
  const purchasesData = months.map(item => ({
    month: getArabicMonthName(item.month),
    value: Number(item.purchases.totals.total_price) || 0,
    originalMonth: item.month,
    label: "المشتريات"
  }));

  // اختيار البيانات حسب التبويب النشط
  const chartData = activeTab === "revenues" ? salesData : purchasesData;
  const currentTotal = activeTab === "revenues" ? salesTotal : purchasesTotal;

  // دالة Tooltip مبسطة تعرض القيمة فقط
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      return (
        <div style={{
          backgroundColor: 'white',
          padding: '8px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <p style={{ margin: 0, fontWeight: 'bold', color: '#333' }}>{`شهر ${label}`}</p>
          <p style={{ 
            margin: '5px 0 0 0', 
            fontWeight: 'bold',
            color: activeTab === "revenues" ? "#4CAF50" : "#2196F3"
          }}>
            {`${value.toLocaleString()}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="Gside bg-white rounded-2xl p-6 shadow-sm none" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            {activeTab === "revenues" ? "تقارير المبيعات" : "تقارير المشتريات"}
          </h2>
          <p className="text-gray-400 text-sm">
            {activeTab === "revenues" 
              ? `إجمالي المبيعات: ${salesTotal.toLocaleString()}`
              : `إجمالي المشتريات: ${purchasesTotal.toLocaleString()}`
            }
          </p>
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
            المبيعات
          </button>

          <button
            onClick={() => setActiveTab("purchases")}
            className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
              activeTab === "purchases"
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-gray-300 text-gray-500"
            }`}
          >
            <Imports />
            المشتريات
          </button>
        </div>
      </div>

      {/* Chart - يتم عرض رسم بياني واحد حسب التبويب */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          barSize={30}
          margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
        >
          <CartesianGrid vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 14 }}
            axisLine={{ stroke: '#e0e0e0' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(value) => `${value}`}
            tick={{ fontSize: 12 }}
            width={60}
            axisLine={{ stroke: '#e0e0e0' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
            fill={activeTab === "revenues" ? "#4CAF50" : "#2196F3"}
            activeBar={{ fill: activeTab === "revenues" ? "#2E7D32" : "#1565C0" }}
            name={activeTab === "revenues" ? "المبيعات" : "المشتريات"}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
// import React, { useState } from "react";
// import "./css/CustomerOrdersChart2.css";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// import { Imports, Revenues } from "./icons/icons";

// export default function CustomerOrdersChart2({ 
//   salesTotal = 0, 
//   purchasesTotal = 0,
//   monthlyData = [] 
// }) {
//   const [activeTab, setActiveTab] = useState("revenues");

//   // استخدام البيانات الواردة أو بيانات افتراضية
//   const defaultMonthlyData = [
//     { month: "يناير", sales: 28, purchases: 15 },
//     { month: "فبراير", sales: 10, purchases: 8 },
//     { month: "مارس", sales: 45, purchases: 20 },
//     { month: "أبريل", sales: 38, purchases: 25 },
//     { month: "مايو", sales: 15, purchases: 10 },
//     { month: "يونيو", sales: 30, purchases: 18 },
//     { month: "يوليو", sales: 35, purchases: 22 },
//     { month: "أغسطس", sales: 28, purchases: 17 },
//     { month: "سبتمبر", sales: 8, purchases: 5 },
//   ];

//   const chartData = (monthlyData.length > 0 ? monthlyData : defaultMonthlyData).map(item => ({
//     month: item.month,
//     value: activeTab === "revenues" ? item.sales : item.purchases,
//     label: activeTab === "revenues" ? "المبيعات" : "المشتريات",
//     fullValue: activeTab === "revenues" ? item.sales * 1000 : item.purchases * 1000 // قيمة كاملة
//   }));

//   // تنسيق الأرقام بعرض الآلاف والملايين
//   const formatNumber = (num) => {
//     if (num >= 1000000) {
//       return `${(num / 1000000).toFixed(1)}M`;
//     } else if (num >= 1000) {
//       return `${(num / 1000).toFixed(1)}K`;
//     }
//     return num.toLocaleString();
//   };

//   return (
//     <div className="Gside bg-white rounded-2xl p-6 shadow-sm none" dir="rtl">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h2 className="text-xl font-semibold">
//             {activeTab === "revenues" ? "تقارير المبيعات الشهرية" : "تقارير المشتريات الشهرية"}
//           </h2>
//           <p className="text-gray-400 text-sm">
//             {activeTab === "revenues" 
//               ? `إجمالي المبيعات: ${formatNumber(salesTotal)}`
//               : `إجمالي المشتريات: ${formatNumber(purchasesTotal)}`
//             }
//           </p>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-3">
//           <button
//             onClick={() => setActiveTab("revenues")}
//             className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
//               activeTab === "revenues"
//                 ? "border-blue-600 bg-blue-50 text-blue-700"
//                 : "border-gray-300 text-gray-500"
//             }`}
//           >
//             <Revenues />
//             المبيعات
//           </button>

//           <button
//             onClick={() => setActiveTab("purchases")}
//             className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
//               activeTab === "purchases"
//                 ? "border-blue-600 bg-blue-50 text-blue-700"
//                 : "border-gray-300 text-gray-500"
//             }`}
//           >
//             <Imports />
//             المشتريات
//           </button>
//         </div>
//       </div>

//       {/* Chart */}
//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart
//           data={chartData}
//           barSize={30}
//           margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
//         >
//           <CartesianGrid vertical={false} stroke="#f0f0f0" />
//           <XAxis dataKey="month" tick={{ fontSize: 14 }} />
//           <YAxis
//             tickFormatter={(v) => `${v} ألف`}
//             tick={{ fontSize: 12 }}
//             width={50}
//           />
//           <Tooltip
//             formatter={(value) => {
//               const formattedValue = Number(value).toFixed(1);
//               const fullValue = value * 1000;
//               return [`${formattedValue} ألف (${formatNumber(fullValue)})`, activeTab === "revenues" ? "المبيعات" : "المشتريات"];
//             }}
//             labelFormatter={(label) => `${label}`}
//           />
//           <Bar
//             dataKey="value"
//             radius={[10, 10, 0, 0]}
//             fill={activeTab === "revenues" ? "#4CAF50" : "#2196F3"}
//             activeBar={{ fill: activeTab === "revenues" ? "#2E7D32" : "#1565C0" }}
//             name={activeTab === "revenues" ? "المبيعات" : "المشتريات"}
//           />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }