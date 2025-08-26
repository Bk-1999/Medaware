import React, { Component } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { AppContext } from "../AppContext";
import "./index.css";

class PerformanceChart extends Component {
  static contextType = AppContext;

  prepareChartData = () => {
    const { campaigns } = this.props;

    return campaigns.map((campaign) => ({
      name: campaign.title.split(" ")[0],
      reach: campaign.reach,
      clicks: campaign.clicks,
    }));
  };

  getChartColors = () => {
    const { darkMode } = this.context;
    return {
      gridColor: darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
      textColor: darkMode ? "#e4e4e7" : "#374151",
      axisColor: darkMode ? "#374151" : "#d1d5db",
      tooltipBg: darkMode ? "#1f2937" : "#ffffff",
      tooltipBorder: darkMode ? "#374151" : "#e5e7eb",
      tooltipText: darkMode ? "#d1d5db" : "#374151",
    };
  };

  CustomTooltip = ({ active, payload, label }) => {
    const { t } = this.context;
    const colors = this.getChartColors();

    if (active && payload && payload.length) {
      return (
        <div
          className="custom-tooltip"
          style={{
            backgroundColor: colors.tooltipBg,
            borderColor: colors.tooltipBorder,
            color: colors.tooltipText,
          }}
        >
          <p className="tooltip-label" style={{ color: colors.tooltipText }}>
            {label}
          </p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.dataKey === "reach" ? t("reach") : t("clicks")}:{" "}
              {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  render() {
    const { t } = this.context;
    const data = this.prepareChartData();
    const colors = this.getChartColors();

    return (
      <div className="performance-chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={colors.gridColor} />
            <XAxis
              dataKey="name"
              tick={{ fill: colors.textColor, fontSize: 12 }}
              axisLine={{ stroke: colors.axisColor }}
            />
            <YAxis
              tick={{ fill: colors.textColor, fontSize: 12 }}
              axisLine={{ stroke: colors.axisColor }}
            />
            <Tooltip content={<this.CustomTooltip />} />
            <Legend
              wrapperStyle={{ color: colors.textColor }}
              iconType="rect"
            />
            <Bar
              dataKey="reach"
              fill="#3b82f6"
              name={t("reach")}
              radius={[2, 2, 0, 0]}
            />
            <Bar
              dataKey="clicks"
              fill="#16a34a"
              name={t("clicks")}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}

export default PerformanceChart;
