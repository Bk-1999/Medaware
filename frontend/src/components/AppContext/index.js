import React, { Component, createContext } from "react";
import { useTranslation } from "react-i18next";
import i18n, { languageOptions } from "../i18n";

const defaultAppContext = {
  darkMode: true,
  toggleDarkMode: () => {},
  language: "en",
  languages: languageOptions,
  t: (key) => key,
  changeLanguage: () => {},
  isAuthenticated: false,
  user: null,
  onLogin: () => {},
  onLogout: () => {},
};

export const AppContext = createContext(defaultAppContext);

export class AppProvider extends Component {
  state = {
    darkMode: true,
    language: "en",
    isAuthenticated: false,
    user: null,
  };

  componentDidMount() {
    // Get current language from i18next
    const currentLanguage = i18n.language || "en";

    // Check for saved theme preference
    const savedTheme = localStorage.getItem("theme");
    const initialDarkMode = savedTheme ? savedTheme === "dark" : true;

    this.setState({
      darkMode: initialDarkMode,
      language: currentLanguage,
    });

    this.applyTheme(initialDarkMode);

    // Listen for language changes from i18next
    i18n.on("languageChanged", (lng) => {
      this.setState({ language: lng });
    });
  }

  componentWillUnmount() {
    i18n.off("languageChanged");
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.darkMode !== this.state.darkMode) {
      this.applyTheme(this.state.darkMode);
      // Save theme preference
      localStorage.setItem("theme", this.state.darkMode ? "dark" : "light");
    }
  }

  toggleDarkMode = () => {
    this.setState((prevState) => ({
      darkMode: !prevState.darkMode,
    }));
  };

  applyTheme = (isDark = this.state.darkMode) => {
    const html = document.documentElement;
    const body = document.body;

    if (isDark) {
      html.classList.add("dark");
      body.style.backgroundColor = "#0a0a0a";
    } else {
      html.classList.remove("dark");
      body.style.backgroundColor = "#f9fafb";
    }
  };

  changeLanguage = (language) => {
    i18n.changeLanguage(language);
    this.setState({ language });
  };

  handleLogin = (user) => {
    this.setState({
      isAuthenticated: true,
      user: user,
    });
  };

  handleLogout = () => {
    this.setState({
      isAuthenticated: false,
      user: null,
    });
  };

  translate = (key, options = {}) => {
    return i18n.t(key, options);
  };

  render() {
    const { children } = this.props;
    const { darkMode, language, isAuthenticated, user } = this.state;

    return (
      <AppContext.Provider
        value={{
          darkMode,
          toggleDarkMode: this.toggleDarkMode,
          language,
          languages: languageOptions,
          t: this.translate,
          changeLanguage: this.changeLanguage,
          isAuthenticated,
          user,
          onLogin: this.handleLogin,
          onLogout: this.handleLogout,
        }}
      >
        {children}
      </AppContext.Provider>
    );
  }
}

export const AppConsumer = AppContext.Consumer;
