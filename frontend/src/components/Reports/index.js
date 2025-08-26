import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import ReportTable from "../ReportTable";
import "./index.css";

class Reports extends Component {
  static contextType = AppContext;

  state = {
    reports: [],
    selectedCampaign: "all",
    selectedDateRange: "last7days",
    selectedReportType: "performance",
    isLoading: true,
    isGenerating: false,
    error: null,
  };

  componentDidMount() {
    this.fetchReports();
  }

  // Available campaigns - now using props for translations
  getCampaigns = () => {
    const { t } = this.props;
    return [
      { value: "all", label: t("allCampaigns") },
      { value: "covid19", label: "COVID-19 Awareness" },
      { value: "heart", label: "Heart Health Month" },
      { value: "diabetes", label: "Diabetes Prevention" },
      { value: "mental", label: "Mental Health Awareness" },
      { value: "nutrition", label: "Nutrition Education" },
      { value: "fitness", label: "Fitness & Exercise" },
    ];
  };

  // Date range options - now using props for translations
  getDateRanges = () => {
    const { t } = this.props;
    return [
      { value: "last7days", label: t("last7Days") },
      { value: "last30days", label: t("last30Days") },
      { value: "last90days", label: t("last90Days") },
      { value: "yeartodate", label: t("yearToDate") },
      { value: "lastyear", label: t("lastYear") },
      { value: "custom", label: t("customRange") },
    ];
  };

  // Report type options - now using props for translations
  getReportTypes = () => {
    const { t } = this.props;
    return [
      { value: "performance", label: t("performanceSummary") },
      { value: "engagement", label: t("engagementAnalysis") },
      { value: "conversion", label: t("conversionReport") },
      { value: "roi", label: t("roiAnalysis") },
      { value: "demographic", label: t("demographicBreakdown") },
      { value: "timeseries", label: t("timeSeriesAnalysis") },
    ];
  };

  // Mock data for existing reports
  generateMockReports = () => {
    const { t } = this.props;
    return [
      {
        id: 1,
        name: "Q4 2024 Performance Summary",
        campaign: t("allCampaigns"),
        type: t("performanceSummary"),
        generated: new Date(Date.now() - 86400000 * 2), // 2 days ago
        format: "PDF",
        size: 2048576, // 2MB
        status: "Ready",
        description: t("comprehensiveQuarterlyAnalysis"),
      },
      {
        id: 2,
        name: t("campaignAnalysis"),
        campaign: "Heart Health Month",
        type: t("engagementAnalysis"),
        generated: new Date(Date.now() - 86400000 * 5), // 5 days ago
        format: "PDF",
        size: 1536000, // 1.5MB
        status: "Ready",
        description: t("detailedEngagementMetrics"),
      },
      {
        id: 3,
        name: "Diabetes Prevention ROI Report",
        campaign: "Diabetes Prevention",
        type: t("roiAnalysis"),
        generated: new Date(Date.now() - 86400000 * 7), // 1 week ago
        format: "Excel",
        size: 1024000, // 1MB
        status: "Ready",
        description: t("roiAnalysisWithProjections"),
      },
      {
        id: 4,
        name: "Mental Health Conversion Metrics",
        campaign: "Mental Health Awareness",
        type: t("conversionReport"),
        generated: new Date(Date.now() - 86400000 * 10), // 10 days ago
        format: "PDF",
        size: 1792000, // 1.7MB
        status: "Ready",
        description: t("conversionFunnelAnalysis"),
      },
      {
        id: 5,
        name: "COVID-19 Campaign Demographics",
        campaign: "COVID-19 Awareness",
        type: t("demographicBreakdown"),
        generated: new Date(Date.now() - 86400000 * 14), // 2 weeks ago
        format: "PDF",
        size: 2560000, // 2.5MB
        status: "Ready",
        description: t("demographicBreakdownInsights"),
      },
      {
        id: 6,
        name: "Nutrition Education Time Series",
        campaign: "Nutrition Education",
        type: t("timeSeriesAnalysis"),
        generated: new Date(Date.now() - 86400000 * 21), // 3 weeks ago
        format: "Excel",
        size: 3072000, // 3MB
        status: "Ready",
        description: t("timeBasedPerformanceTrends"),
      },
      {
        id: 7,
        name: t("weeklyReport"),
        campaign: "Fitness & Exercise",
        type: t("performanceSummary"),
        generated: new Date(Date.now() - 86400000 * 28), // 4 weeks ago
        format: "PDF",
        size: 1800000, // 1.8MB
        status: "Ready",
        description: t("weeklyPerformanceMetrics"),
      },
      {
        id: 8,
        name: t("multiCampaignComparison"),
        campaign: t("allCampaigns"),
        type: t("engagementAnalysis"),
        generated: new Date(Date.now() - 86400000 * 35), // 5 weeks ago
        format: "Excel",
        size: 4096000, // 4MB
        status: "Ready",
        description: t("comparativeAnalysisAllCampaigns"),
      },
    ];
  };

  // Simulate API call with mock data (no backend needed)
  fetchReports = async () => {
    try {
      // Simulate network delay
      setTimeout(() => {
        this.setState({
          reports: this.generateMockReports(),
          isLoading: false,
        });
      }, 800); // Reduced delay for better UX
    } catch (error) {
      const { t } = this.props;
      this.setState({
        error: new Error(t("failedToFetchReports")),
        isLoading: false,
      });
    }
  };

  // Handle form selection changes
  handleSelectChange = (field, value) => {
    this.setState({
      [field]: value,
      error: null,
    });
  };

  // Generate realistic metrics for reports
  generateReportMetrics = () => {
    return {
      totalImpressions: Math.floor(Math.random() * 1000000 + 500000),
      uniqueReach: Math.floor(Math.random() * 500000 + 100000),
      engagementRate: (Math.random() * 8 + 3).toFixed(2),
      clickThroughRate: (Math.random() * 4 + 1).toFixed(2),
      conversionRate: (Math.random() * 3 + 0.5).toFixed(2),
      costPerAcquisition: (Math.random() * 50 + 10).toFixed(2),
      returnOnInvestment: Math.floor(Math.random() * 250 + 150),
      demographics: {
        age18to24: Math.floor(Math.random() * 15 + 10),
        age25to34: Math.floor(Math.random() * 20 + 25),
        age35to44: Math.floor(Math.random() * 15 + 20),
        age45to54: Math.floor(Math.random() * 15 + 15),
        age55plus: Math.floor(Math.random() * 10 + 15),
        female: Math.floor(Math.random() * 20 + 45),
        male: Math.floor(Math.random() * 20 + 35),
        other: Math.floor(Math.random() * 5 + 3),
      },
    };
  };

  // Generate and download a report (no backend needed)
  handleDownloadReport = async () => {
    const { t } = this.props;
    this.setState({ isGenerating: true, error: null });

    try {
      const { selectedCampaign, selectedDateRange, selectedReportType } =
        this.state;

      const campaigns = this.getCampaigns();
      const dateRanges = this.getDateRanges();
      const reportTypes = this.getReportTypes();

      // Get labels for selected options
      const campaignLabel =
        campaigns.find((c) => c.value === selectedCampaign)?.label ||
        t("allCampaigns");
      const dateLabel =
        dateRanges.find((d) => d.value === selectedDateRange)?.label ||
        t("last7Days");
      const typeLabel =
        reportTypes.find((rt) => rt.value === selectedReportType)?.label ||
        t("performanceSummary");

      // Simulate report generation delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Generate realistic metrics
      const metrics = this.generateReportMetrics();

      // Create comprehensive mock report content with translations
      const reportContent = `
MedAware ${t("campaignReports")}
========================

${t("reportType")}: ${typeLabel}
${t("campaign")}: ${campaignLabel}
${t("dateRange")}: ${dateLabel}
${t("generated")}: ${new Date().toLocaleString()}

${t("executiveSummary").toUpperCase()}
================
${t("reportInsightsDescription")}

${t("keyPerformanceIndicators").toUpperCase()}
==========================
• ${t("totalImpressions")}: ${metrics.totalImpressions.toLocaleString()}
• ${t("uniqueReach")}: ${metrics.uniqueReach.toLocaleString()}
• ${t("engagementRate")}: ${metrics.engagementRate}%
• ${t("clickThroughRate")}: ${metrics.clickThroughRate}%
• ${t("conversionRate")}: ${metrics.conversionRate}%
• ${t("costPerAcquisition")}: $${metrics.costPerAcquisition}
• ${t("returnOnInvestment")}: ${metrics.returnOnInvestment}%

${t("performanceAnalysis").toUpperCase()}
===================
Campaign Performance: ${
        metrics.returnOnInvestment > 200
          ? t("excellent")
          : metrics.returnOnInvestment > 150
          ? t("good")
          : t("average")
      }
${t("engagementQuality")}: ${
        metrics.engagementRate > 6
          ? t("high")
          : metrics.engagementRate > 4
          ? t("medium")
          : t("low")
      }
${t("conversionEfficiency")}: ${
        metrics.conversionRate > 2
          ? t("aboveAverage")
          : metrics.conversionRate > 1
          ? t("average")
          : t("belowAverage")
      }

DEMOGRAPHIC BREAKDOWN
====================
Age Groups:
• 18-24 years: ${metrics.demographics.age18to24}%
• 25-34 years: ${metrics.demographics.age25to34}%
• 35-44 years: ${metrics.demographics.age35to44}%
• 45-54 years: ${metrics.demographics.age45to54}%
• 55+ years: ${metrics.demographics.age55plus}%

Gender Distribution:
• Female: ${metrics.demographics.female}%
• Male: ${metrics.demographics.male}%
• Other/Not specified: ${metrics.demographics.other}%

CHANNEL PERFORMANCE
==================
• Social Media: ${(Math.random() * 40 + 30).toFixed(1)}% of total reach
• Email Marketing: ${(Math.random() * 30 + 20).toFixed(1)}% of total reach
• Display Advertising: ${(Math.random() * 25 + 15).toFixed(1)}% of total reach
• Search Marketing: ${(Math.random() * 20 + 10).toFixed(1)}% of total reach

${t("recommendations").toUpperCase()}
===============
1. ${t("optimizeTargeting")}
2. ${t("adjustMessaging")}
3. ${t("reallocateBudget")}
4. ${t("implementTesting")}

---
${t("generatedBy")} MedAware Analytics Platform
© ${new Date().getFullYear()} MedAware Healthcare Solutions. ${t(
        "allRightsReserved"
      )}
      `;

      const blob = new Blob([reportContent], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      const date = new Date().toISOString().split("T")[0];
      const campaignName =
        selectedCampaign === "all" ? "AllCampaigns" : selectedCampaign;
      const filename = `MedAware_${campaignName}_${selectedReportType}_${date}.pdf`;

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const newReport = {
        id: Date.now(),
        name: `${typeLabel} - ${campaignLabel}`,
        campaign: campaignLabel,
        type: typeLabel,
        generated: new Date(),
        format: "PDF",
        size: reportContent.length,
        status: "Ready",
        description: `${t(
          "generatedReportFor"
        )} ${campaignLabel.toLowerCase()}`,
      };

      this.setState((prevState) => ({
        reports: [newReport, ...prevState.reports],
        isGenerating: false,
      }));

      console.log(`Report generated and downloaded: ${filename}`);
    } catch (error) {
      const { t } = this.props;
      this.setState({
        error: new Error(t("failedToGenerateReport")),
        isGenerating: false,
      });
    }
  };

  // Clear error message
  clearError = () => {
    this.setState({ error: null });
  };

  render() {
    const { t } = this.props;
    const {
      reports,
      selectedCampaign,
      selectedDateRange,
      selectedReportType,
      isLoading,
      isGenerating,
      error,
    } = this.state;

    const campaigns = this.getCampaigns();
    const dateRanges = this.getDateRanges();
    const reportTypes = this.getReportTypes();

    const currentReports =
      reports.length > 0 ? this.generateMockReports() : reports;

    return (
      <div className="reports-container">
        {/* Header */}
        <div className="reports-header">
          <h2 className="reports-title">{t("campaignReports")}</h2>
          <p className="reports-subtitle">{t("generateDownloadReports")}</p>
        </div>

        {/* Report Generation Form */}
        <div className="reports-form-section">
          <h3 className="reports-form-title">{t("generatePdfReport")}</h3>

          <div className="reports-form-grid">
            <div className="reports-form-group">
              <label className="reports-label">{t("campaign")}</label>
              <select
                value={selectedCampaign}
                onChange={(e) =>
                  this.handleSelectChange("selectedCampaign", e.target.value)
                }
                className="reports-select"
              >
                {campaigns.map((campaign) => (
                  <option key={campaign.value} value={campaign.value}>
                    {campaign.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="reports-form-group">
              <label className="reports-label">{t("dateRange")}</label>
              <select
                value={selectedDateRange}
                onChange={(e) =>
                  this.handleSelectChange("selectedDateRange", e.target.value)
                }
                className="reports-select"
              >
                {dateRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="reports-form-group">
              <label className="reports-label">{t("reportType")}</label>
              <select
                value={selectedReportType}
                onChange={(e) =>
                  this.handleSelectChange("selectedReportType", e.target.value)
                }
                className="reports-select"
              >
                {reportTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="reports-form-actions">
            <button
              onClick={this.handleDownloadReport}
              disabled={isGenerating}
              className="reports-download-btn"
            >
              {isGenerating ? (
                <>
                  <svg
                    className="reports-loading-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="reports-loading-circle"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="reports-loading-path"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  {t("generating")}...
                </>
              ) : (
                <>
                  <svg
                    className="reports-download-icon"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  {t("generatePdfReport")}
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="reports-error">
              <div className="reports-error-content">
                <svg
                  className="reports-error-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="reports-error-text">{error.message}</span>
                <button
                  onClick={this.clearError}
                  className="reports-error-close"
                >
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Recent Reports Table */}
        <div className="reports-table-section">
          <h3 className="reports-table-title">{t("recentReports")}</h3>

          {isLoading ? (
            <div className="reports-loading">
              <svg
                className="reports-spinner"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="reports-spinner-circle"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="reports-spinner-path"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>{t("loadingReports")}</span>
            </div>
          ) : (
            <ReportTable reports={currentReports} />
          )}
        </div>
      </div>
    );
  }
}

export default withTranslation()(Reports);
