import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import "./index.css";

class ReportTable extends Component {
  static contextType = AppContext;

  state = {
    isModalOpen: false,
    selectedReport: null,
  };

  formatFileSize = (bytes) => {
    const { t } = this.props;
    if (bytes === 0) return `0 ${t("bytes")}`;
    const k = 1024;
    const sizes = [t("bytes"), t("kb"), t("mb"), t("gb")];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  formatDate = (date) => {
    const { i18n } = this.props;
    const locale =
      i18n.language === "es"
        ? "es-ES"
        : i18n.language === "fr"
        ? "fr-FR"
        : "en-US";

    return new Date(date).toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  formatDateTime = (date) => {
    const { i18n } = this.props;
    const locale =
      i18n.language === "es"
        ? "es-ES"
        : i18n.language === "fr"
        ? "fr-FR"
        : "en-US";

    return new Date(date).toLocaleString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  handleDownload = (reportId, reportName, format = "PDF", size = 0) => {
    const { t } = this.props;
    console.log(`Downloading report: ${reportName} (ID: ${reportId})`);

    try {
      let content, mimeType, fileExtension;

      switch (format.toUpperCase()) {
        case "PDF":
          content = this.generateMockPDFContent(reportName);
          mimeType = "application/pdf";
          fileExtension = "pdf";
          break;
        case "EXCEL":
          content = this.generateMockExcelContent(reportName);
          mimeType =
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
          fileExtension = "xlsx";
          break;
        case "TXT":
          content = this.generateMockTxtContent(reportName);
          mimeType = "text/plain";
          fileExtension = "txt";
          break;
        default:
          content = this.generateMockTxtContent(reportName);
          mimeType = "text/plain";
          fileExtension = "txt";
      }

      // Create blob and download
      const blob = new Blob([content], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      // Generate filename with timestamp
      const timestamp = new Date().toISOString().split("T")[0];
      const fileName = `${reportName
        .replace(/[^a-z0-9]/gi, "_")
        .toLowerCase()}_${timestamp}.${fileExtension}`;

      link.href = url;
      link.download = fileName;
      link.style.display = "none";

      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up the URL object
      window.URL.revokeObjectURL(url);

      // Show success message
      this.showDownloadNotification(t("downloading"), reportName, "success");
    } catch (error) {
      console.error("Download failed:", error);
      this.showDownloadNotification(
        t("failedToGenerateReport"),
        reportName,
        "error"
      );
    }
  };

  generateMockPDFContent = (reportName) => {
    // Generate mock PDF-like content (in real app, you'd generate actual PDF)
    return `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 80
>>
stream
BT
/F1 12 Tf
72 720 Td
(${reportName}) Tj
0 -20 Td
(Campaign Performance Report) Tj
0 -20 Td
(Generated on: ${new Date().toLocaleDateString()}) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000206 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
338
%%EOF`;
  };

  generateMockExcelContent = (reportName) => {
    // Generate CSV content that Excel can open
    const { t } = this.props;
    return `${reportName} - Campaign Performance Report
Generated on: ${new Date().toLocaleDateString()}

${t("keyPerformanceIndicators")}
Metric,Value
${t("totalImpressions")},${(
      Math.floor(Math.random() * 500000) + 100000
    ).toLocaleString()}
${t("uniqueReach")},${(
      Math.floor(Math.random() * 300000) + 50000
    ).toLocaleString()}
${t("totalClicks")},${(
      Math.floor(Math.random() * 25000) + 5000
    ).toLocaleString()}
${t("clickThroughRate")},${(Math.random() * 3 + 1).toFixed(2)}%
${t("conversionRate")},${(Math.random() * 5 + 2).toFixed(2)}%
${t("costPerClick")},$${(Math.random() * 2 + 0.5).toFixed(2)}
${t("returnOnInvestment")},${(Math.random() * 200 + 50).toFixed(1)}%

${t("demographicBreakdown")}
Age Group,Percentage
18-24,15%
25-34,35%
35-44,28%
45-54,15%
55+,7%

Gender Split
${t("male")},45%
${t("female")},52%
${t("other")},3%

${t("topPerformingContent")}
Content Title,Performance,Engagement Rate
Summer Wellness Campaign,${t("high")},8.5%
Mental Health Awareness,${t("medium")},6.2%
Fitness Challenge Promo,${t("high")},9.1%
Nutrition Tips Series,${t("low")},3.8%`;
  };

  generateMockTxtContent = (reportName) => {
    const { t } = this.props;
    return `${reportName.toUpperCase()}
${t("campaignPerformance")} ${t("reports")}
${"=".repeat(50)}

${t("generated")}: ${new Date().toLocaleString()}
${t("reportType")}: ${t("performanceSummary")}

${t("executiveSummary")}
${"-".repeat(20)}
${t("reportInsightsDescription")}

${t("keyPerformanceIndicators")}
${"-".repeat(30)}
• ${t("totalImpressions")}: ${(
      Math.floor(Math.random() * 500000) + 100000
    ).toLocaleString()}
• ${t("uniqueReach")}: ${(
      Math.floor(Math.random() * 300000) + 50000
    ).toLocaleString()}
• ${t("totalClicks")}: ${(
      Math.floor(Math.random() * 25000) + 5000
    ).toLocaleString()}
• ${t("clickThroughRate")}: ${(Math.random() * 3 + 1).toFixed(2)}%
• ${t("conversionRate")}: ${(Math.random() * 5 + 2).toFixed(2)}%
• ${t("costPerClick")}: $${(Math.random() * 2 + 0.5).toFixed(2)}
• ${t("returnOnInvestment")}: ${(Math.random() * 200 + 50).toFixed(1)}%

${t("performanceAnalysis")}
${"-".repeat(20)}
✓ ${t("clickThroughRate")}: ${t("good")} - ${(Math.random() * 3 + 1).toFixed(
      2
    )}%
✓ ${t("conversionRate")}: ${t("excellent")} - ${(Math.random() * 5 + 2).toFixed(
      2
    )}%
→ ${t("costPerClick")}: ${t("average")} - $${(Math.random() * 2 + 0.5).toFixed(
      2
    )}

${t("demographicBreakdown")}
${"-".repeat(20)}
${t("ageDistribution")}:
• 18-24: 15%
• 25-34: 35%
• 35-44: 28%
• 45-54: 15%
• 55+: 7%

${t("genderSplit")}:
• ${t("male")}: 45%
• ${t("female")}: 52%
• ${t("other")}: 3%

${t("topPerformingContent")}
${"-".repeat(25)}
1. Summer Wellness Campaign - ${t("high")} (8.5% ${t("engagementRate")})
2. Mental Health Awareness - ${t("medium")} (6.2% ${t("engagementRate")})
3. Fitness Challenge Promo - ${t("high")} (9.1% ${t("engagementRate")})
4. Nutrition Tips Series - ${t("low")} (3.8% ${t("engagementRate")})

${t("recommendations")}
${"-".repeat(15)}
• ${t("optimizeTargeting")}
• ${t("adjustMessaging")}
• ${t("reallocateBudget")}
• ${t("implementTesting")}

${"=".repeat(50)}
${t("generatedBy")} Campaign Analytics Dashboard
${new Date().getFullYear()} ${t("allRightsReserved")}`;
  };

  showDownloadNotification = (message, reportName, type = "success") => {
    // Create a simple notification system
    const notification = document.createElement("div");
    notification.className = `reporttable-download-notification ${type}`;
    notification.innerHTML = `
      <div class="reporttable-notification-content">
        <div class="reporttable-notification-icon">
          ${type === "success" ? "✓" : "✗"}
        </div>
        <div class="reporttable-notification-text">
          <strong>${message}</strong>
          <br>
          <small>${reportName}</small>
        </div>
      </div>
    `;

    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === "success" ? "#10b981" : "#ef4444"};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      z-index: 10000;
      animation: slideInRight 0.3s ease-out;
      max-width: 300px;
      font-family: system-ui, -apple-system, sans-serif;
    `;

    // Add animation keyframes
    if (!document.getElementById("reporttable-notification-styles")) {
      const style = document.createElement("style");
      style.id = "reporttable-notification-styles";
      style.textContent = `
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
        .reporttable-notification-content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .reporttable-notification-icon {
          font-size: 18px;
          font-weight: bold;
        }
        .reporttable-notification-text {
          flex: 1;
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease-out";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  handleExportData = (report) => {
    const { t } = this.props;
    try {
      // Generate comprehensive data export in JSON format
      const reportData = this.generateMockReportData(report);
      const exportData = {
        reportInfo: {
          id: report.id,
          name: report.name,
          campaign: report.campaign,
          generated: report.generated,
          format: report.format,
          size: report.size,
          description: report.description,
        },
        performanceMetrics: reportData.overview,
        demographics: reportData.demographics,
        topPerformingContent: reportData.topPerformingContent,
        exportMetadata: {
          exportedAt: new Date().toISOString(),
          exportedBy: "Campaign Analytics Dashboard",
          version: "1.0",
        },
      };

      const jsonContent = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonContent], { type: "application/json" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      const timestamp = new Date().toISOString().split("T")[0];
      const fileName = `${report.name
        .replace(/[^a-z0-9]/gi, "_")
        .toLowerCase()}_data_export_${timestamp}.json`;

      link.href = url;
      link.download = fileName;
      link.style.display = "none";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      this.showDownloadNotification(
        t("exportData"),
        `${report.name} (JSON)`,
        "success"
      );
    } catch (error) {
      console.error("Data export failed:", error);
      this.showDownloadNotification("Export Failed", report.name, "error");
    }
  };

  handleView = (report) => {
    console.log(`Viewing report: ${report.name} (ID: ${report.id})`);
    this.setState({
      isModalOpen: true,
      selectedReport: report,
    });
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
  };

  handleCloseModal = () => {
    this.setState({
      isModalOpen: false,
      selectedReport: null,
    });
    // Restore body scroll
    document.body.style.overflow = "auto";
  };

  handleEscapeKey = (event) => {
    if (event.key === "Escape") {
      this.handleCloseModal();
    }
  };

  handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      this.handleCloseModal();
    }
  };

  generateMockReportData = (report) => {
    // Generate realistic mock data for the report
    return {
      overview: {
        totalImpressions: Math.floor(Math.random() * 500000) + 100000,
        uniqueReach: Math.floor(Math.random() * 300000) + 50000,
        clicks: Math.floor(Math.random() * 25000) + 5000,
        conversions: Math.floor(Math.random() * 2500) + 500,
        ctr: (Math.random() * 3 + 1).toFixed(2) + "%",
        conversionRate: (Math.random() * 5 + 2).toFixed(2) + "%",
        costPerClick: "$" + (Math.random() * 2 + 0.5).toFixed(2),
        roi: (Math.random() * 200 + 50).toFixed(1) + "%",
      },
      demographics: {
        ageGroups: [
          { range: "18-24", percentage: 15 },
          { range: "25-34", percentage: 35 },
          { range: "35-44", percentage: 28 },
          { range: "45-54", percentage: 15 },
          { range: "55+", percentage: 7 },
        ],
        genderSplit: {
          male: 45,
          female: 52,
          other: 3,
        },
      },
      topPerformingContent: [
        {
          title: "Summer Wellness Campaign",
          performance: "High",
          engagement: "8.5%",
        },
        {
          title: "Mental Health Awareness",
          performance: "Medium",
          engagement: "6.2%",
        },
        {
          title: "Fitness Challenge Promo",
          performance: "High",
          engagement: "9.1%",
        },
        {
          title: "Nutrition Tips Series",
          performance: "Low",
          engagement: "3.8%",
        },
      ],
    };
  };

  componentDidUpdate(prevProps, prevState) {
    if (this.state.isModalOpen && !prevState.isModalOpen) {
      document.addEventListener("keydown", this.handleEscapeKey);
    } else if (!this.state.isModalOpen && prevState.isModalOpen) {
      document.removeEventListener("keydown", this.handleEscapeKey);
    }
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleEscapeKey);
    document.body.style.overflow = "auto";
  }

  render() {
    const { reports, t } = this.props;
    const { isModalOpen, selectedReport } = this.state;

    let reportData = null;
    if (selectedReport) {
      reportData = this.generateMockReportData(selectedReport);
    }

    if (!reports || reports.length === 0) {
      return (
        <div className="reporttable-table-empty">
          <div className="reporttable-empty-state-content">
            <svg
              className="reporttable-empty-state-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="reporttable-empty-state-title">
              {t("noReportsFound")}
            </h3>
            <p className="reporttable-empty-state-description">
              {t("noReportsDescription")}
            </p>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="reporttable-table-container">
          <div className="reporttable-table-wrapper">
            <table className="reporttable-table">
              <thead className="reporttable-table-header">
                <tr>
                  <th className="reporttable-table-th">{t("reportName")}</th>
                  <th className="reporttable-table-th">{t("campaign")}</th>
                  <th className="reporttable-table-th">{t("generated")}</th>
                  <th className="reporttable-table-th">{t("format")}</th>
                  <th className="reporttable-table-th">{t("actions")}</th>
                </tr>
              </thead>
              <tbody className="reporttable-table-body">
                {reports.map((report) => (
                  <tr key={report.id} className="reporttable-table-row">
                    <td className="reporttable-table-td">
                      <div className="reporttable-name-cell">
                        <h4 className="reporttable-name">{report.name}</h4>
                        {report.description && (
                          <p className="reporttable-description">
                            {report.description}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="reporttable-table-td">
                      <span className="reporttable-campaign">
                        {report.campaign}
                      </span>
                    </td>
                    <td className="reporttable-table-td">
                      <span className="reporttable-date">
                        {this.formatDate(report.generated)}
                      </span>
                    </td>
                    <td className="reporttable-table-td">
                      <div className="reporttable-format-cell">
                        <span
                          className={`reporttable-format-badge reporttable-format-${report.format.toLowerCase()}`}
                        >
                          {report.format === "PDF"
                            ? t("pdfFormat")
                            : report.format === "Excel"
                            ? t("excelFormat")
                            : report.format === "TXT"
                            ? t("textFormat")
                            : report.format}
                        </span>
                        <span className="reporttable-file-size">
                          {this.formatFileSize(report.size)}
                        </span>
                      </div>
                    </td>
                    <td className="reporttable-table-td">
                      <div className="reporttable-actions">
                        <button
                          onClick={() => this.handleView(report)}
                          className="reporttable-action-btn reporttable-view-btn"
                          title={t("viewReport")}
                        >
                          <svg
                            className="reporttable-action-icon"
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
                        </button>
                        <button
                          onClick={() =>
                            this.handleDownload(
                              report.id,
                              report.name,
                              report.format,
                              report.size
                            )
                          }
                          className="reporttable-action-btn reporttable-download-btn"
                          title={t("downloadReport")}
                        >
                          <svg
                            className="reporttable-action-icon"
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
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="reporttable-table-footer">
            <div className="reporttable-table-info">
              <span className="reporttable-table-count">
                {t("showing")} {reports.length} {t("of")} {reports.length}{" "}
                {t("showingReports")}
              </span>
            </div>
          </div>
        </div>

        {/* Report Details Modal */}
        {isModalOpen && selectedReport && reportData && (
          <div
            className="reporttable-modal-overlay"
            onClick={this.handleOverlayClick}
          >
            <div className="reporttable-modal-container">
              {/* Header */}
              <div className="reporttable-modal-header">
                <div className="reporttable-modal-header-content">
                  <div className="reporttable-header-info">
                    <h2 className="reporttable-modal-title">
                      {selectedReport.name}
                    </h2>
                    <span className="reporttable-campaign-tag">
                      {selectedReport.campaign}
                    </span>
                  </div>
                  <div className="reporttable-header-meta">
                    <span
                      className={`reporttable-format-badge reporttable-format-${selectedReport.format.toLowerCase()}`}
                    >
                      {selectedReport.format === "PDF"
                        ? t("pdfFormat")
                        : selectedReport.format === "Excel"
                        ? t("excelFormat")
                        : selectedReport.format === "TXT"
                        ? t("textFormat")
                        : selectedReport.format}
                    </span>
                  </div>
                </div>
                <button
                  className="reporttable-close-button"
                  onClick={this.handleCloseModal}
                  aria-label="Close"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="reporttable-modal-content">
                {/* Report Info Section */}
                <div className="reporttable-info-section">
                  <div className="reporttable-info-grid">
                    <div className="reporttable-info-item">
                      <span className="reporttable-info-label">
                        {t("generated")}
                      </span>
                      <span className="reporttable-info-value">
                        {this.formatDateTime(selectedReport.generated)}
                      </span>
                    </div>
                    <div className="reporttable-info-item">
                      <span className="reporttable-info-label">
                        {t("fileSize")}
                      </span>
                      <span className="reporttable-info-value">
                        {this.formatFileSize(selectedReport.size)}
                      </span>
                    </div>
                    <div className="reporttable-info-item">
                      <span className="reporttable-info-label">
                        {t("reportType")}
                      </span>
                      <span className="reporttable-info-value">
                        {t("performanceSummary")}
                      </span>
                    </div>
                    <div className="reporttable-info-item">
                      <span className="reporttable-info-label">
                        {t("status")}
                      </span>
                      <span className="reporttable-status-badge reporttable-status-completed">
                        {t("completed")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="reporttable-section">
                  <h3 className="reporttable-section-title">
                    {t("executiveSummary")}
                  </h3>
                  <p className="reporttable-section-description">
                    {t("reportInsightsDescription")}
                  </p>
                </div>

                {/* Key Performance Indicators */}
                <div className="reporttable-section">
                  <h3 className="reporttable-section-title">
                    {t("keyPerformanceIndicators")}
                  </h3>
                  <div className="reporttable-kpi-grid">
                    <div className="reporttable-kpi-card">
                      <div className="reporttable-kpi-icon reporttable-impressions-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </div>
                      <div className="reporttable-kpi-info">
                        <span className="reporttable-kpi-label">
                          {t("uniqueReach")}
                        </span>
                        <span className="reporttable-kpi-value">
                          {reportData.overview.uniqueReach.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="reporttable-kpi-card">
                      <div className="reporttable-kpi-icon reporttable-clicks-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M7.5 6.5C7.5 8.981 9.519 11 12 11s4.5-2.019 4.5-4.5S14.481 2 12 2 7.5 4.019 7.5 6.5zM20 21h1v-1c0-3.859-3.141-7-7-7h-4c-3.859 0-7 3.141-7 7v1h17z" />
                        </svg>
                      </div>
                      <div className="reporttable-kpi-info">
                        <span className="reporttable-kpi-label">
                          {t("totalClicks")}
                        </span>
                        <span className="reporttable-kpi-value">
                          {reportData.overview.clicks.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="reporttable-kpi-card">
                      <div className="reporttable-kpi-icon reporttable-roi-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                        </svg>
                      </div>
                      <div className="reporttable-kpi-info">
                        <span className="reporttable-kpi-label">
                          {t("returnOnInvestment")}
                        </span>
                        <span className="reporttable-kpi-value reporttable-positive">
                          {reportData.overview.roi}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="reporttable-section">
                  <h3 className="reporttable-section-title">
                    {t("performanceAnalysis")}
                  </h3>
                  <div className="reporttable-performance-metrics-grid">
                    <div className="reporttable-metric-item">
                      <span className="reporttable-metric-label">
                        {t("clickThroughRate")}
                      </span>
                      <span className="reporttable-metric-value">
                        {reportData.overview.ctr}
                      </span>
                      <span className="reporttable-metric-trend reporttable-positive">
                        ↗ {t("good")}
                      </span>
                    </div>
                    <div className="reporttable-metric-item">
                      <span className="reporttable-metric-label">
                        {t("conversionRate")}
                      </span>
                      <span className="reporttable-metric-value">
                        {reportData.overview.conversionRate}
                      </span>
                      <span className="reporttable-metric-trend reporttable-positive">
                        ↗ {t("excellent")}
                      </span>
                    </div>
                    <div className="reporttable-metric-item">
                      <span className="reporttable-metric-label">
                        {t("costPerClick")}
                      </span>
                      <span className="reporttable-metric-value">
                        {reportData.overview.costPerClick}
                      </span>
                      <span className="reporttable-metric-trend reporttable-neutral">
                        → {t("average")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Demographics Section */}
                <div className="reporttable-section">
                  <h3 className="reporttable-section-title">
                    {t("demographicBreakdown")}
                  </h3>
                  <div className="reporttable-demographics-grid">
                    <div className="reporttable-demo-card">
                      <h4 className="reporttable-demo-card-title">
                        {t("ageDistribution")}
                      </h4>
                      <div className="reporttable-age-distribution">
                        {reportData.demographics.ageGroups.map(
                          (group, index) => (
                            <div key={index} className="reporttable-age-group">
                              <span className="reporttable-age-range">
                                {group.range}
                              </span>
                              <div className="reporttable-age-bar">
                                <div
                                  className="reporttable-age-fill"
                                  style={{ width: `${group.percentage}%` }}
                                ></div>
                              </div>
                              <span className="reporttable-age-percentage">
                                {group.percentage}%
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div className="reporttable-demo-card">
                      <h4 className="reporttable-demo-card-title">
                        {t("genderSplit")}
                      </h4>
                      <div className="reporttable-gender-distribution">
                        <div className="reporttable-gender-item">
                          <span className="reporttable-gender-label">
                            {t("male")}
                          </span>
                          <span className="reporttable-gender-percentage">
                            {reportData.demographics.genderSplit.male}%
                          </span>
                        </div>
                        <div className="reporttable-gender-item">
                          <span className="reporttable-gender-label">
                            {t("female")}
                          </span>
                          <span className="reporttable-gender-percentage">
                            {reportData.demographics.genderSplit.female}%
                          </span>
                        </div>
                        <div className="reporttable-gender-item">
                          <span className="reporttable-gender-label">
                            {t("other")}
                          </span>
                          <span className="reporttable-gender-percentage">
                            {reportData.demographics.genderSplit.other}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Top Performing Content */}
                <div className="reporttable-section">
                  <h3 className="reporttable-section-title">
                    {t("topPerformingContent")}
                  </h3>
                  <div className="reporttable-content-performance-list">
                    {reportData.topPerformingContent.map((content, index) => (
                      <div key={index} className="reporttable-content-item">
                        <div className="reporttable-content-info">
                          <span className="reporttable-content-title">
                            {content.title}
                          </span>
                          <span className="reporttable-content-engagement">
                            {t("engagementRate")}: {content.engagement}
                          </span>
                        </div>
                        <span
                          className={`reporttable-performance-badge reporttable-performance-${content.performance.toLowerCase()}`}
                        >
                          {t(content.performance.toLowerCase())}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="reporttable-modal-actions">
                  <button
                    className="reporttable-action-btn reporttable-secondary"
                    onClick={this.handleCloseModal}
                  >
                    {t("close")}
                  </button>
                  <div className="reporttable-primary-actions">
                    <button
                      className="reporttable-action-btn reporttable-primary"
                      onClick={() =>
                        this.handleDownload(
                          selectedReport.id,
                          selectedReport.name,
                          selectedReport.format,
                          selectedReport.size
                        )
                      }
                    >
                      {t("downloadReport")}
                    </button>
                    <button
                      className="reporttable-action-btn reporttable-primary"
                      onClick={() => this.handleExportData(selectedReport)}
                    >
                      {t("exportData")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
}

export default withTranslation()(ReportTable);
