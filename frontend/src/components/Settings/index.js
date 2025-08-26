import React, { Component } from "react";
import { withTranslation } from "react-i18next";
import { AppContext } from "../AppContext";
import { languageOptions } from "../i18n";
import "./index.css";

class Settings extends Component {
  static contextType = AppContext;

  state = {
    // User data
    name: "Bhargav",
    email: "admin@medaware.com",
    role: "Marketing Director",
    team: "Healthcare Marketing",

    // Settings
    settings: {
      language: "en",
      darkMode: false,
      notifications: {
        email: true,
        browser: false,
        mobile: true,
        marketing: true,
        security: true,
      },
    },

    // UI states
    isSaving: false,
    isSuccess: false,
    error: null,
  };

  componentDidMount() {
    this.loadUserData();
    // Sync language and theme with context
    const { language, darkMode } = this.context;
    this.setState((prevState) => ({
      settings: {
        ...prevState.settings,
        language: language,
        darkMode: darkMode,
      },
    }));
  }

  // Available languages
  getLanguages = () => {
    return languageOptions;
  };

  // Load user data (simulate API call)
  loadUserData = async () => {
    try {
      // Simulate API call
      setTimeout(() => {
        console.log("User data loaded");
      }, 500);
    } catch (error) {
      const { t } = this.props;
      this.setState({
        error:
          error instanceof Error ? error : new Error(t("failedToLoadUserData")),
      });
    }
  };

  // Handle input change
  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      isSuccess: false,
      error: null,
    });
  };

  // Handle language change
  handleLanguageChange = (languageCode) => {
    const { changeLanguage } = this.context;

    changeLanguage(languageCode);

    // Update local state
    this.setState((prevState) => ({
      settings: {
        ...prevState.settings,
        language: languageCode,
      },
      isSuccess: false,
      error: null,
    }));
  };

  // Handle dark mode toggle
  handleDarkModeToggle = () => {
    const { toggleDarkMode } = this.context;

    toggleDarkMode();

    // Update local state
    this.setState((prevState) => ({
      settings: {
        ...prevState.settings,
        darkMode: !prevState.settings.darkMode,
      },
      isSuccess: false,
      error: null,
    }));
  };

  // Handle notification toggle
  handleNotificationToggle = (type) => {
    this.setState((prevState) => ({
      settings: {
        ...prevState.settings,
        notifications: {
          ...prevState.settings.notifications,
          [type]: !prevState.settings.notifications[type],
        },
      },
      isSuccess: false,
      error: null,
    }));
  };

  // Save settings
  saveSettings = async () => {
    const { t } = this.props;
    this.setState({ isSaving: true, error: null, isSuccess: false });

    try {
      const { name, email, settings } = this.state;

      // Simulate API call
      const settingsData = {
        name,
        email,
        settings,
      };

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Settings saved:", settingsData);

      this.setState({ isSaving: false, isSuccess: true });

      // Show success message for 3 seconds
      setTimeout(() => {
        this.setState({ isSuccess: false });
      }, 3000);
    } catch (error) {
      this.setState({
        error:
          error instanceof Error ? error : new Error(t("failedToSaveSettings")),
        isSaving: false,
      });
    }
  };

  // Reset settings to default
  resetSettings = () => {
    this.setState({
      settings: {
        language: "en",
        darkMode: false,
        notifications: {
          email: true,
          browser: false,
          mobile: true,
          marketing: true,
          security: true,
        },
      },
      isSuccess: false,
      error: null,
    });
  };

  render() {
    const { t } = this.props;
    const { darkMode } = this.context;
    const { name, email, settings, isSaving, isSuccess, error } = this.state;

    const languages = this.getLanguages();

    return (
      <div className="settings-container">
        <div className="settings-header">
          <h1 className="settings-title">{t("settings")}</h1>
          <p className="settings-subtitle">{t("manageAccountPreferences")}</p>
        </div>

        <div className="settings-content">
          {/* Account Settings */}
          <div className="settings-section">
            <h2 className="settings-section-title">{t("accountSettings")}</h2>
            <div className="settings-form-grid">
              <div className="settings-form-group">
                <label className="settings-label">{t("fullName")}</label>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={this.handleInputChange}
                  className="settings-input"
                />
              </div>
              <div className="settings-form-group">
                <label className="settings-label">{t("emailAddress")}</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={this.handleInputChange}
                  className="settings-input"
                />
              </div>
              <div className="settings-form-group">
                <label className="settings-label">{t("role")}</label>
                <input
                  type="text"
                  value={t("marketingDirector")}
                  className="settings-input settings-input-disabled"
                  disabled
                />
              </div>
              <div className="settings-form-group">
                <label className="settings-label">{t("team")}</label>
                <input
                  type="text"
                  value={t("healthcareMarketingTeam")}
                  className="settings-input settings-input-disabled"
                  disabled
                />
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className="settings-section">
            <h2 className="settings-section-title">{t("appearance")}</h2>
            <div className="settings-toggle-item">
              <div className="settings-toggle-content">
                <h3 className="settings-toggle-title">{t("darkMode")}</h3>
                <p className="settings-toggle-description">
                  {t("toggleDarkMode")}
                </p>
              </div>
              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={this.handleDarkModeToggle}
                  className="settings-switch-input"
                />
                <span className="settings-switch-slider"></span>
              </label>
            </div>
          </div>

          {/* Language Settings */}
          <div className="settings-section">
            <h2 className="settings-section-title">{t("language")}</h2>
            <div className="settings-form-group">
              <label className="settings-label">{t("defaultLanguage")}</label>
              <select
                value={settings.language}
                onChange={(e) => this.handleLanguageChange(e.target.value)}
                className="settings-select"
              >
                {Object.entries(languages).map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="settings-section">
            <h2 className="settings-section-title">{t("notifications")}</h2>
            <div className="settings-toggle-group">
              <div className="settings-toggle-item">
                <div className="settings-toggle-content">
                  <h3 className="settings-toggle-title">
                    {t("emailNotifications")}
                  </h3>
                  <p className="settings-toggle-description">
                    {t("receiveEmailDesc")}
                  </p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.email}
                    onChange={() => this.handleNotificationToggle("email")}
                    className="settings-switch-input"
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="settings-toggle-item">
                <div className="settings-toggle-content">
                  <h3 className="settings-toggle-title">
                    {t("browserNotifications")}
                  </h3>
                  <p className="settings-toggle-description">
                    {t("receiveBrowserDesc")}
                  </p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.browser}
                    onChange={() => this.handleNotificationToggle("browser")}
                    className="settings-switch-input"
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="settings-toggle-item">
                <div className="settings-toggle-content">
                  <h3 className="settings-toggle-title">
                    {t("mobileNotifications")}
                  </h3>
                  <p className="settings-toggle-description">
                    {t("receiveMobileDesc")}
                  </p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.mobile}
                    onChange={() => this.handleNotificationToggle("mobile")}
                    className="settings-switch-input"
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="settings-toggle-item">
                <div className="settings-toggle-content">
                  <h3 className="settings-toggle-title">
                    {t("marketingNotifications")}
                  </h3>
                  <p className="settings-toggle-description">
                    {t("receiveMarketingDesc")}
                  </p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.marketing}
                    onChange={() => this.handleNotificationToggle("marketing")}
                    className="settings-switch-input"
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>

              <div className="settings-toggle-item">
                <div className="settings-toggle-content">
                  <h3 className="settings-toggle-title">
                    {t("securityNotifications")}
                  </h3>
                  <p className="settings-toggle-description">
                    {t("receiveSecurityDesc")}
                  </p>
                </div>
                <label className="settings-switch">
                  <input
                    type="checkbox"
                    checked={settings.notifications.security}
                    onChange={() => this.handleNotificationToggle("security")}
                    className="settings-switch-input"
                  />
                  <span className="settings-switch-slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="settings-actions">
            <div className="settings-actions-left">
              <button
                onClick={this.resetSettings}
                className="settings-btn settings-btn-secondary"
                disabled={isSaving}
              >
                {t("resetToDefaults")}
              </button>
            </div>

            <div className="settings-actions-right">
              {isSuccess && (
                <div className="settings-success-message">
                  <svg
                    className="settings-success-icon"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {t("settingsSaved")}
                </div>
              )}

              {error && (
                <div className="settings-error-message">{error.message}</div>
              )}

              <button
                onClick={this.saveSettings}
                disabled={isSaving}
                className="settings-btn settings-btn-primary"
              >
                {isSaving ? (
                  <>
                    <svg
                      className="settings-loading-icon"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="settings-loading-circle"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="settings-loading-path"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    {t("saving")}...
                  </>
                ) : (
                  t("saveChanges")
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withTranslation()(Settings);
