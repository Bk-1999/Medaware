import React, { Component } from "react";
import { AppContext } from "../AppContext";
import "./index.css";

class CampaignCard extends Component {
  static contextType = AppContext;

  state = {
    isModalOpen: false,
  };

  formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  handleViewDetails = () => {
    console.log("Viewing details for campaign:", this.props.campaign.title);
    this.setState({ isModalOpen: true });

    document.body.style.overflow = "hidden";
  };

  handleCloseModal = () => {
    this.setState({ isModalOpen: false });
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

  calculateROI = (campaign) => {
    // Mock ROI calculation - replace with your actual logic
    const revenue = campaign.clicks * 2.5; // Assuming $2.5 per click
    const cost = campaign.reach * 0.05; // Assuming $0.05 per reach
    return (((revenue - cost) / cost) * 100).toFixed(1);
  };

  getEngagementRate = (campaign) => {
    return ((campaign.clicks / campaign.reach) * 100).toFixed(2);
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
    const { campaign } = this.props;
    const { t } = this.context;
    const { isModalOpen } = this.state;

    const roi = this.calculateROI(campaign);
    const engagementRate = this.getEngagementRate(campaign);

    return (
      <>
        <div className="campaign-card">
          <img
            src={campaign.image}
            alt={campaign.title}
            className="campaign-card-image"
          />

          <div className="campaign-card-content">
            <h3 className="campaign-card-title">{campaign.title}</h3>

            <div className="campaign-metrics-grid">
              <div className="metric-item">
                <span className="metric-label">{t("reach")}</span>
                <span className="metric-value">
                  {this.formatNumber(campaign.reach)}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">{t("clicks")}</span>
                <span className="metric-value">
                  {this.formatNumber(campaign.clicks)}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">{t("ctr")}</span>
                <span className="metric-value">{campaign.ctr}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">{t("status")}</span>
                <span
                  className={`status-badge status-${campaign.status.toLowerCase()}`}
                >
                  {t(campaign.status.toLowerCase())}
                </span>
              </div>
            </div>

            <button
              className="view-details-btn"
              onClick={this.handleViewDetails}
            >
              {t("viewDetails")}
            </button>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={this.handleOverlayClick}>
            <div className="modal-container">
              {/* Header */}
              <div className="modal-header">
                <div className="modal-header-content">
                  <h2 className="modal-title">{campaign.title}</h2>
                  <span
                    className={`status-badge status-${campaign.status.toLowerCase()}`}
                  >
                    {t(campaign.status.toLowerCase())}
                  </span>
                </div>
                <button
                  className="close-button"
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
              <div className="modal-content">
                {/* Campaign Image */}
                <div className="campaign-image-container">
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="campaign-modal-image"
                  />
                </div>

                {/* Key Metrics Grid */}
                <div className="metrics-section">
                  <h3 className="section-title">
                    {t("keyMetrics") || "Key Metrics"}
                  </h3>
                  <div className="detailed-metrics-grid">
                    <div className="metric-card">
                      <div className="metric-icon reach-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </div>
                      <div className="metric-info">
                        <span className="metric-detail-label">
                          {t("totalReach") || "Total Reach"}
                        </span>
                        <span className="metric-detail-value">
                          {this.formatNumber(campaign.reach)}
                        </span>
                      </div>
                    </div>

                    <div className="metric-card">
                      <div className="metric-icon clicks-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6z" />
                        </svg>
                      </div>
                      <div className="metric-info">
                        <span className="metric-detail-label">
                          {t("totalClicks") || "Total Clicks"}
                        </span>
                        <span className="metric-detail-value">
                          {this.formatNumber(campaign.clicks)}
                        </span>
                      </div>
                    </div>

                    <div className="metric-card">
                      <div className="metric-icon ctr-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
                        </svg>
                      </div>
                      <div className="metric-info">
                        <span className="metric-detail-label">
                          {t("clickThroughRate") || "Click Through Rate"}
                        </span>
                        <span className="metric-detail-value">
                          {campaign.ctr}
                        </span>
                      </div>
                    </div>

                    <div className="metric-card">
                      <div className="metric-icon engagement-icon">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </div>
                      <div className="metric-info">
                        <span className="metric-detail-label">
                          {t("engagementRate") || "Engagement Rate"}
                        </span>
                        <span className="metric-detail-value">
                          {engagementRate}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Overview */}
                <div className="performance-section">
                  <h3 className="section-title">
                    {t("performanceOverview") || "Performance Overview"}
                  </h3>
                  <div className="performance-cards">
                    <div className="performance-card">
                      <div className="performance-metric">
                        <span className="performance-label">
                          {t("roi") || "ROI"}
                        </span>
                        <span className="performance-value positive">
                          {roi}%
                        </span>
                      </div>
                      <div className="performance-trend">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className="trend-up"
                        >
                          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM7.5 4.5a.5.5 0 0 1 1 0v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3z" />
                        </svg>
                        <span className="trend-text">
                          {t("trending") || "Trending Up"}
                        </span>
                      </div>
                    </div>

                    <div className="performance-card">
                      <div className="performance-metric">
                        <span className="performance-label">
                          {t("costPerClick") || "Cost Per Click"}
                        </span>
                        <span className="performance-value">$0.05</span>
                      </div>
                      <div className="performance-description">
                        {t("below_average") || "Below average"}
                      </div>
                    </div>

                    <div className="performance-card">
                      <div className="performance-metric">
                        <span className="performance-label">
                          {t("conversionRate") || "Conversion Rate"}
                        </span>
                        <span className="performance-value">3.2%</span>
                      </div>
                      <div className="performance-description">
                        {t("above_industry") || "Above industry standard"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Campaign Timeline */}
                <div className="timeline-section">
                  <h3 className="section-title">
                    {t("campaignTimeline") || "Campaign Timeline"}
                  </h3>
                  <div className="timeline">
                    <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <span className="timeline-date">
                          {t("created") || "Created"}: Jan 15, 2024
                        </span>
                        <span className="timeline-description">
                          {t("campaignSetup") || "Campaign setup completed"}
                        </span>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <div className="timeline-dot active"></div>
                      <div className="timeline-content">
                        <span className="timeline-date">
                          {t("launched") || "Launched"}: Jan 20, 2024
                        </span>
                        <span className="timeline-description">
                          {t("campaignLive") || "Campaign went live"}
                        </span>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <div className="timeline-dot"></div>
                      <div className="timeline-content">
                        <span className="timeline-date">
                          {t("optimized") || "Optimized"}: Feb 1, 2024
                        </span>
                        <span className="timeline-description">
                          {t("performanceTuning") ||
                            "Performance tuning applied"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="modal-actions">
                  <button
                    className="campaigncard-action-btn action-btn secondary"
                    onClick={this.handleCloseModal}
                  >
                    {t("close") || "Close"}
                  </button>
                  <div className="campaigncard-action-btn primary-actions">
                    <button className="campaigncard-action-btn action-btn primary">
                      {t("editCampaign") || "Edit Campaign"}
                    </button>
                    <button className="campaigncard-action-btn action-btn primary">
                      {t("viewAnalytics") || "View Analytics"}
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

export default CampaignCard;
