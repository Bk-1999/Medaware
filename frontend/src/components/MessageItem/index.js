import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import "./index.css";

class MessageItem extends Component {
  static contextType = AppContext;

  // Format timestamp to readable time with localization
  formatTime = (timestamp) => {
    if (!timestamp) return "";

    const { i18n } = this.props;
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.abs(now - date) / 36e5;

    // Set locale based on current language from i18next
    const locale =
      i18n.language === "es"
        ? "es-ES"
        : i18n.language === "fr"
        ? "fr-FR"
        : "en-US";

    if (diffInHours < 24) {
      // Show time for messages within 24 hours
      return date.toLocaleTimeString(locale, {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      // Show date for older messages
      return date.toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    }
  };

  render() {
    const { message } = this.props;
    const { sender, content, timestamp, isCurrentUser, avatar } = message;

    return (
      <div
        className={`message-item ${
          isCurrentUser ? "message-item-current" : "message-item-other"
        }`}
      >
        {!isCurrentUser && (
          <div className="message-item-avatar">
            <img
              src={
                avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  sender
                )}&background=3b82f6&color=ffffff&size=40`
              }
              alt={sender}
              className="message-item-avatar-img"
            />
          </div>
        )}

        <div className="message-item-content">
          {!isCurrentUser && (
            <div className="message-item-sender">{sender}</div>
          )}

          <div
            className={`message-item-bubble ${
              isCurrentUser
                ? "message-item-bubble-current"
                : "message-item-bubble-other"
            }`}
          >
            <p className="message-item-text">{content}</p>
            <span className="message-item-time">
              {this.formatTime(timestamp)}
            </span>
          </div>
        </div>

        {isCurrentUser && (
          <div className="message-item-avatar">
            <img
              src={
                avatar ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  sender
                )}&background=3b82f6&color=ffffff&size=40`
              }
              alt={sender}
              className="message-item-avatar-img"
            />
          </div>
        )}
      </div>
    );
  }
}

export default withTranslation()(MessageItem);
