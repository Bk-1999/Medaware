import React, { Component } from "react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import Notification from "../Notification";
import { languageOptions } from "../i18n";
import "./index.css";

class Header extends Component {
  static contextType = AppContext;

  state = {
    showLanguageDropdown: false,
    notification: null,
  };

  toggleLanguageDropdown = () => {
    this.setState((prevState) => ({
      showLanguageDropdown: !prevState.showLanguageDropdown,
    }));
  };

  handleLanguageChange = (lang) => {
    const { changeLanguage, t } = this.context;

    // Change language
    changeLanguage(lang);

    // Show notification
    const languageName = t(`languageName.${lang}`);
    const message = t("languageChangedTo", { language: languageName });

    this.setState({
      showLanguageDropdown: false,
      notification: {
        message,
        type: "success",
        id: Date.now(),
      },
    });
  };

  componentDidMount() {
    // Close dropdown when clicking outside
    document.addEventListener("click", this.handleClickOutside);
  }

  componentWillUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  }

  handleClickOutside = (event) => {
    if (!event.target.closest(".language-selector")) {
      this.setState({ showLanguageDropdown: false });
    }
  };

  closeNotification = () => {
    this.setState({ notification: null });
  };

  render() {
    const { toggleSidebar, title } = this.props;
    const { showLanguageDropdown, notification } = this.state;
    const { darkMode, toggleDarkMode, language, t } = this.context;

    return (
      <>
        <header className="header">
          <div className="header-left">
            {/* Menu button - only visible on mobile */}
            <button
              onClick={toggleSidebar}
              className="sidebar-toggle-btn mobile-only"
            >
              <svg
                className="toggle-icon"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h1 className="header-title">{title}</h1>
          </div>

          <div className="header-right">
            {/* Theme Toggle */}
            <button
              className="header-btn theme-btn"
              onClick={toggleDarkMode}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? (
                // Sun icon for dark mode (clicking will switch to light)
                <svg
                  className="header-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                // Moon icon for light mode (clicking will switch to dark)
                <svg
                  className="header-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>

            {/* Language Selector */}
            <div className="language-selector">
              <button
                className="language-btn"
                onClick={this.toggleLanguageDropdown}
              >
                <span className="language-text">
                  {languageOptions[language]}
                </span>

                {/* Globe emoji for mobile */}
                <span className="globe-icon">🌍</span>

                {/* Dropdown arrow for both desktop and mobile */}
                <svg
                  className="dropdown-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {showLanguageDropdown && (
                <div className="language-dropdown">
                  {Object.entries(languageOptions).map(([code, name]) => (
                    <button
                      key={code}
                      className={`language-option ${
                        language === code ? "active" : ""
                      }`}
                      onClick={() => this.handleLanguageChange(code)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Notification */}
        {notification && (
          <Notification
            key={notification.id}
            message={notification.message}
            type={notification.type}
            onClose={this.closeNotification}
          />
        )}
      </>
    );
  }
}

export default Header;
