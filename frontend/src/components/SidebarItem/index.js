import React, { Component } from "react";
import "./index.css";

class SidebarItem extends Component {
  handleClick = () => {
    const { onClick, to } = this.props;
    if (onClick) {
      onClick();
    }
    // Simple navigation without external dependency
    if (to && typeof window !== "undefined") {
      window.history.pushState({}, "", to);
    }
  };

  render() {
    const { icon, label, active, badge } = this.props;

    return (
      <div
        onClick={this.handleClick}
        className={`sidebar-item ${active ? "sidebar-item-active" : ""}`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.handleClick();
          }
        }}
        aria-label={label}
      >
        <span className="sidebar-item-icon">{icon}</span>
        <span className="sidebar-item-label">{label}</span>
        {badge && <span className="sidebar-item-badge">{badge}</span>}
      </div>
    );
  }
}

export default SidebarItem;
