import React, { Component } from "react";
import { AppContext } from "../AppContext";
import Sidebar from "../Sidebar";
import Header from "../Navbar";
import Dashboard from "../Dashboard";
import Campaigns from "../Campaigns";
import TeamChat from "../TeamChat";
import Reports from "../Reports";
import Settings from "../Settings";
import "./index.css";

class MainLayout extends Component {
  static contextType = AppContext;

  state = {
    sidebarOpen:
      typeof window !== "undefined" ? window.innerWidth >= 1024 : false,
    currentPage: "dashboard",
  };

  componentDidMount() {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", this.handleResize);

      this.setState({
        sidebarOpen: window.innerWidth >= 1024,
      });
    }
  }

  componentWillUnmount() {
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.handleResize);
    }
  }

  handleResize = () => {
    if (typeof window !== "undefined") {
      this.setState({
        sidebarOpen: window.innerWidth >= 1024,
      });
    }
  };

  // Toggle sidebar
  toggleSidebar = () => {
    this.setState((prevState) => ({
      sidebarOpen: !prevState.sidebarOpen,
    }));
  };

  // Handle page navigation
  handlePageChange = (page) => {
    this.setState({
      currentPage: page,
      sidebarOpen: window.innerWidth >= 1024,
    });
  };

  // Render current page content
  renderCurrentPage = () => {
    const { currentPage } = this.state;

    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "campaigns":
        return <Campaigns />;
      case "team-chat":
        return <TeamChat />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Get page title with proper translation
  getPageTitle = (currentPage, t) => {
    const titles = {
      dashboard: t("dashboard"),
      campaigns: t("campaigns"),
      "team-chat": t("team"),
      reports: t("reports"),
      settings: t("settings"),
    };
    return titles[currentPage] || t("dashboard");
  };

  render() {
    const { sidebarOpen, currentPage } = this.state;
    const { t } = this.context;

    return (
      <div className="main-layout">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          toggleSidebar={this.toggleSidebar}
          currentPage={currentPage}
          onPageChange={this.handlePageChange}
        />

        {/* Main Content */}
        <div className="main-layout-content">
          {/* Header */}
          <Header
            toggleSidebar={this.toggleSidebar}
            title={this.getPageTitle(currentPage, t)}
          />

          {/* Content Area */}
          <main className="content-area">{this.renderCurrentPage()}</main>
        </div>

        {/* Mobile Overlay */}
        {sidebarOpen &&
          typeof window !== "undefined" &&
          window.innerWidth < 1024 && (
            <div className="mobile-overlay" onClick={this.toggleSidebar} />
          )}
      </div>
    );
  }
}

export default MainLayout;
