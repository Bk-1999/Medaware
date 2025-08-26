import React, { Component } from "react";
import CampaignCard from "../CampaignCard";
import PerformanceChart from "../PerformanceChart";
import { AppContext } from "../AppContext";
import "./index.css";

class Campaigns extends Component {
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
            "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=300&h=200&fit=crop",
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
            "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=200&fit=crop",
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

  handleNewCampaign = () => {
    console.log("Creating new campaign...");
  };

  formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  render() {
    const { campaigns, isLoading, error } = this.state;
    const { t } = this.context;

    if (isLoading) {
      return (
        <div className="campaigns-loading">
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
        </div>
      );
    }

    if (error) {
      return <div className="campaigns-error">{error.message}</div>;
    }

    return (
      <div className="campaigns-container">
        {/* Header */}
        <div className="campaigns-header">
          <h1 className="campaigns-title">{t("campaignPerformance")}</h1>
          <button className="new-campaign-btn" onClick={this.handleNewCampaign}>
            <svg
              className="plus-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            {t("newCampaign")}
          </button>
        </div>

        {/* Performance Chart Section */}
        <div className="performance-section">
          <h2 className="performance-title">{t("campaignPerformance")}</h2>
          <div className="chart-container">
            <div className="performance-chart-wrapper">
              <PerformanceChart campaigns={campaigns} />
            </div>
          </div>
        </div>

        {/* Campaign Cards Grid */}
        <div className="campaigns-grid">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </div>
    );
  }
}

export default Campaigns;
