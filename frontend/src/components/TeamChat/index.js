import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import "./index.css";

class TeamChat extends Component {
  static contextType = AppContext;

  state = {
    messages: [
      {
        id: 1,
        sender: "Marketing Team",
        message:
          "Are we ready to launch the diabetes prevention campaign next week?",
        time: "1 hour ago",
        isOwnMessage: false,
      },
      {
        id: 2,
        sender: "Lisa Chen",
        message:
          "I've uploaded the new creative assets for the heart health campaign.",
        time: "45 minutes ago",
        isOwnMessage: false,
      },
      {
        id: 3,
        sender: "You",
        message:
          "Let's schedule a meeting to review the mental health awareness campaign.",
        time: "30 minutes ago",
        isOwnMessage: true,
      },
      {
        id: 4,
        sender: "Dr. Sarah Johnson",
        message: "Sounds good. How about tomorrow at 10 AM?",
        time: "15 minutes ago",
        isOwnMessage: false,
      },
    ],
    newMessage: "",
  };

  handleInputChange = (e) => {
    this.setState({ newMessage: e.target.value });
  };

  handleSendMessage = () => {
    const { newMessage, messages } = this.state;
    const { t } = this.props;

    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        sender: t("you"),
        message: newMessage,
        time: "now",
        isOwnMessage: true,
      };

      this.setState({
        messages: [...messages, newMsg],
        newMessage: "",
      });
    }
  };

  handleKeyPress = (e) => {
    if (e.key === "Enter") {
      this.handleSendMessage();
    }
  };

  render() {
    const { messages, newMessage } = this.state;
    const { t } = this.props;

    return (
      <div className="team-chat-container">
        <div className="chat-header">
          <h2 className="chat-title">{t("teamChat")}</h2>
          <p className="chat-subtitle">{t("healthcareMarketingTeam")}</p>
          <div className="chat-status">
            <div className="status-indicator"></div>
            <span className="status-text">{t("membersOnline")}</span>
          </div>
        </div>

        <div className="chat-messages">
          <div className="chat-simulation-note">
            <span>{t("simulatedChatNote")}</span>
          </div>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`message ${
                message.isOwnMessage ? "message-own" : "message-other"
              }`}
            >
              {!message.isOwnMessage && (
                <div className="message-avatar">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                      message.sender
                    )}&background=3b82f6&color=ffffff&size=32`}
                    alt={message.sender}
                    className="avatar-img"
                  />
                </div>
              )}
              <div className="message-bubble">
                {!message.isOwnMessage && (
                  <div className="message-sender">{message.sender}</div>
                )}
                <div className="message-content">
                  <p className="message-text">{message.message}</p>
                  <span className="message-time">{message.time}</span>
                </div>
              </div>
              {message.isOwnMessage && (
                <div className="message-avatar">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                      message.sender
                    )}&background=3b82f6&color=ffffff&size=32`}
                    alt={message.sender}
                    className="avatar-img"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="chat-input-container">
          <div className="input-wrapper">
            <input
              type="text"
              value={newMessage}
              onChange={this.handleInputChange}
              onKeyPress={this.handleKeyPress}
              placeholder={t("typeMessage")}
              className="chat-input"
            />
            <button className="emoji-button" title={t("addEmoji")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m9 9 1.5 1.5L16 6" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
            </button>
            <button className="attach-button" title={t("attachFile")}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.64 16.2a2 2 0 0 1-2.83-2.83l8.49-8.49" />
              </svg>
            </button>
          </div>
          <button
            onClick={this.handleSendMessage}
            className="send-button"
            disabled={!newMessage.trim()}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22,2 15,22 11,13 2,9 22,2" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
}

export default withTranslation()(TeamChat);
