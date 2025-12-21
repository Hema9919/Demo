import "./css/CustomerOrdersChart .css";
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import "./css/CustomerOrdersChart .css";

const CustomerOrdersChart = ({ totalOrders, data,title,head,icon }) => {
  // data = [{ name: 'تم التنفيذ', value: 7 }, { name: 'جاري التنفيذ', value: 43 }]
  const COLORS = ["#6FCF97", "#2F80ED"]; // أخضر للتم، أزرق للجاري

  return (
    <div className="chart-card">
      <h3>{icon} {head}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={2}
            startAngle={90}
            endAngle={-270}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="chart-center">
        <p>{title}</p>
        <p>{totalOrders} </p>
      </div>

      <div className="chart-legend">
        {data.map((item, index) => (
          <div key={index} className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            ></span>
            <span>{item.name} {item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerOrdersChart;
