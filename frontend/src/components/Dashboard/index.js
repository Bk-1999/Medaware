import React, { Component } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import "./index.css";

class Dashboard extends Component {
  static contextType = AppContext;

  state = {
    campaigns: [],
    isLoading: true,
    error: null,
  };

  componentDidMount() {
    this.fetchCampaigns();
  }

  fetchCampaigns = async () => {
    try {
      const mockData = [
        {
          id: 1,
          title: "COVID-19 Awareness",
          reach: 12000,
          clicks: 3400,
          ctr: "28.3%",
          status: "Active",
          image:
            "https://images.unsplash.com/photo-1584515933487-779824d29309?w=40&h=40&fit=crop&crop=center",
        },
        {
          id: 2,
          title: "Heart Health Month",
          reach: 8700,
          clicks: 2500,
          ctr: "29.1%",
          status: "Completed",
          image:
            "https://images.unsplash.com/photo-1559757296-5c84adc6d116?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhlYXJ0JTIwaGVhbHRofGVufDB8fDB8fHww",
        },
        {
          id: 3,
          title: "Diabetes Prevention",
          reach: 9500,
          clicks: 2800,
          ctr: "29.5%",
          status: "Active",
          image:
            "https://plus.unsplash.com/premium_photo-1715958890454-f635023f9a26?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGlhYmV0ZXMlMjBjaGVja2luZ3xlbnwwfHwwfHx8MA%3D%3D",
        },
        {
          id: 4,
          title: "Mental Health Awareness",
          reach: 10200,
          clicks: 3100,
          ctr: "30.4%",
          status: "Planning",
          image:
            "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=40&h=40&fit=crop&crop=center",
        },
      ];

      setTimeout(() => {
        this.setState({
          campaigns: mockData,
          isLoading: false,
        });
      }, 1000);
    } catch (error) {
      this.setState({
        error:
          error instanceof Error
            ? error
            : new Error("Failed to fetch campaigns"),
        isLoading: false,
      });
    }
  };

  formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  getStatsCardsData = () => {
    const { t } = this.props;
    const { campaigns } = this.state;
    const totalReach = campaigns.reduce(
      (sum, campaign) => sum + campaign.reach,
      0
    );
    const totalClicks = campaigns.reduce(
      (sum, campaign) => sum + campaign.clicks,
      0
    );
    const avgCtr =
      totalReach > 0
        ? ((totalClicks / totalReach) * 100).toFixed(1) + "%"
        : "0%";

    return [
      {
        title: t("totalCampaigns"),
        value: campaigns.length,
        change: "25% " + t("moreLastMonth"),
        icon: "campaigns",
        color: "text-blue-500",
      },
      {
        title: t("activeUsers"),
        value: 423,
        change: "12% " + t("increase"),
        icon: "users",
        color: "text-blue-500",
      },
      {
        title: t("totalReach"),
        value: totalReach,
        change: "18% " + t("growth"),
        icon: "reach",
        color: "text-purple-500",
      },
      {
        title: t("conversionRate"),
        value: avgCtr,
        change: "2.1% " + t("improvement"),
        icon: "conversion",
        color: "text-green-500",
      },
    ];
  };

  getWeeklyChartData = () => {
    return [
      { day: "Mon", impressions: 2400, engagements: 1200 },
      { day: "Tue", impressions: 2800, engagements: 1400 },
      { day: "Wed", impressions: 3200, engagements: 1800 },
      { day: "Thu", impressions: 4000, engagements: 2100 },
      { day: "Fri", impressions: 3800, engagements: 1900 },
      { day: "Sat", impressions: 2900, engagements: 1300 },
      { day: "Sun", impressions: 3300, engagements: 1600 },
    ];
  };

  getCampaignStatusData = () => {
    const { t } = this.props;
    return [
      { name: t("active"), value: 45, color: "#10b981" },
      { name: t("completed"), value: 30, color: "#3b82f6" },
      { name: t("planning"), value: 25, color: "#f59e0b" },
    ];
  };

  getChartColors = () => {
    const { darkMode } = this.context;
    return {
      gridColor: darkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
      textColor: darkMode ? "#e4e4e7" : "#374151",
      tooltipBg: darkMode ? "#27272a" : "#ffffff",
      tooltipBorder: darkMode ? "#3f3f46" : "#e5e7eb",
    };
  };

  renderIcon = (icon, color) => {
    const iconClass = `dashboard-icon ${color}`;

    switch (icon) {
      case "campaigns":
        return (
          <svg
            className={iconClass}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        );
      case "users":
        return (
          <svg
            className={iconClass}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        );
      case "reach":
        return (
          <svg
            className={iconClass}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        );
      case "conversion":
        return (
          <svg
            className={iconClass}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
            />
          </svg>
        );
      default:
        return (
          <svg
            className={iconClass}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
    }
  };

  render() {
    const { campaigns, isLoading, error } = this.state;
    const { t } = this.props;

    if (isLoading) {
      return (
        <div className="dashboard-loading">
          <svg
            className="dashboard-spinner"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="dashboard-spinner-circle"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="dashboard-spinner-path"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
      );
    }

    if (error) {
      return <div className="dashboard-error">{error.message}</div>;
    }

    const weeklyData = this.getWeeklyChartData();
    const statusData = this.getCampaignStatusData();
    const chartColors = this.getChartColors();

    return (
      <div className="dashboard-container">
        {/* Stats Overview */}
        <div className="dashboard-stats-grid">
          {this.getStatsCardsData().map((stat, index) => (
            <div key={index} className="dashboard-stats-card">
              <div className="dashboard-stats-content">
                <div className="dashboard-stats-info">
                  <p className="dashboard-stats-title">{stat.title}</p>
                  <p className="dashboard-stats-value">
                    {typeof stat.value === "number"
                      ? this.formatNumber(stat.value)
                      : stat.value}
                  </p>
                </div>
                <div className="dashboard-stats-icon-container">
                  {this.renderIcon(stat.icon, stat.color)}
                </div>
              </div>
              <div className="dashboard-stats-change">
                <span className="dashboard-stats-badge">
                  <svg
                    className="dashboard-stats-arrow"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 10l7-7m0 0l7 7m-7-7v18"
                    />
                  </svg>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="dashboard-charts-grid">
          <div className="dashboard-chart-card dashboard-weekly-stats">
            <h3 className="dashboard-chart-title">{t("weeklyStatistics")}</h3>
            <div className="dashboard-chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={weeklyData}
                  margin={{ top: 20, right: 20, left: 0, bottom: 25 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={chartColors.gridColor}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: chartColors.textColor }}
                    height={40}
                    interval={0}
                  />
                  <YAxis tick={{ fill: chartColors.textColor }} width={35} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltipBg,
                      color: chartColors.textColor,
                      border: `1px solid ${chartColors.tooltipBorder}`,
                    }}
                  />
                  <Legend wrapperStyle={{ color: chartColors.textColor }} />
                  <Line
                    type="monotone"
                    dataKey="impressions"
                    name={t("impressions")}
                    stroke="#3b82f6"
                    activeDot={{ r: 8 }}
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="engagements"
                    name={t("engagements")}
                    stroke="#f59e0b"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dashboard-chart-card">
            <h3 className="dashboard-chart-title">{t("campaignStatus")}</h3>
            <div className="dashboard-chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltipBg,
                      color: chartColors.textColor,
                      border: `1px solid ${chartColors.tooltipBorder}`,
                    }}
                  />
                  <Legend wrapperStyle={{ color: chartColors.textColor }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Campaigns Table */}
        <div className="dashboard-table-card">
          <h3 className="dashboard-table-title">{t("recentCampaigns")}</h3>
          <div className="dashboard-table-container">
            <table className="dashboard-table">
              <thead className="dashboard-table-header">
                <tr>
                  <th className="dashboard-table-th">{t("campaign")}</th>
                  <th className="dashboard-table-th">{t("reach")}</th>
                  <th className="dashboard-table-th">{t("clicks")}</th>
                  <th className="dashboard-table-th">{t("ctr")}</th>
                  <th className="dashboard-table-th">{t("status")}</th>
                </tr>
              </thead>
              <tbody className="dashboard-table-body">
                {campaigns.map((campaign) => (
                  <tr key={campaign.id} className="dashboard-table-row">
                    <td className="dashboard-table-td">
                      <div className="dashboard-campaign-info">
                        <div
                          className="dashboard-campaign-image"
                          style={{ backgroundImage: `url(${campaign.image})` }}
                        ></div>
                        <div className="dashboard-campaign-title">
                          {campaign.title}
                        </div>
                      </div>
                    </td>
                    <td className="dashboard-table-td">
                      <div className="dashboard-table-text">
                        {this.formatNumber(campaign.reach)}
                      </div>
                    </td>
                    <td className="dashboard-table-td">
                      <div className="dashboard-table-text">
                        {this.formatNumber(campaign.clicks)}
                      </div>
                    </td>
                    <td className="dashboard-table-td">
                      <div className="dashboard-table-text">{campaign.ctr}</div>
                    </td>
                    <td className="dashboard-table-td">
                      <span
                        className={`dashboard-status-badge dashboard-status-${campaign.status.toLowerCase()}`}
                      >
                        {t(campaign.status.toLowerCase())}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }
}

export default withTranslation()(Dashboard);
