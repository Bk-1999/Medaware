import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../AppContext";
import "./index.css";

class AuthPage extends Component {
  static contextType = AppContext;

  state = {
    activeTab: "login",
    loginForm: {
      username: "",
      password: "",
    },
    registerForm: {
      username: "",
      password: "",
      confirmPassword: "",
      name: "",
    },
    loginError: null,
    registerError: null,
    isLoggingIn: false,
    isRegistering: false,
  };

  // Handle login form input changes
  handleLoginChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      loginForm: {
        ...prevState.loginForm,
        [name]: value,
      },
    }));
  };

  // Handle register form input changes
  handleRegisterChange = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      registerForm: {
        ...prevState.registerForm,
        [name]: value,
      },
    }));
  };

  // Handle login submit
  handleLoginSubmit = async (e) => {
    e.preventDefault();
    const { onLogin } = this.context;
    const { loginForm } = this.state;

    this.setState({ isLoggingIn: true, loginError: null });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate successful login
      if (loginForm.username === "admin" && loginForm.password === "admin123") {
        const user = {
          username: loginForm.username,
          name: "Dr. Bhargav",
          role: "Marketing Director",
        };

        onLogin(user);

        this.setState({ isLoggingIn: false });
        console.log("Login successful, redirecting to home");
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (error) {
      this.setState({
        loginError: error instanceof Error ? error.message : "Login failed",
        isLoggingIn: false,
      });
    }
  };

  // Handle register submit
  handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const { onLogin } = this.context;
    const { registerForm } = this.state;

    // Validate password match
    if (registerForm.password !== registerForm.confirmPassword) {
      this.setState({ registerError: "Passwords do not match" });
      return;
    }

    this.setState({ isRegistering: true, registerError: null });

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate successful registration
      const user = {
        username: registerForm.username,
        name: registerForm.name,
        role: "Marketing Director",
      };

      onLogin(user);

      this.setState({ isRegistering: false });
      console.log("Registration successful, redirecting to home");
    } catch (error) {
      this.setState({
        registerError:
          error instanceof Error ? error.message : "Registration failed",
        isRegistering: false,
      });
    }
  };

  // Simulate login with demo credentials
  loginWithDemo = async () => {
    this.setState(
      {
        loginForm: {
          username: "admin",
          password: "admin123",
        },
      },
      () => {
        this.handleLoginSubmit({ preventDefault: () => {} });
      }
    );
  };

  // Toggle between login and register tabs
  switchTab = (tab) => {
    this.setState({ activeTab: tab, loginError: null, registerError: null });
  };

  // Translation function
  t = (key) => {
    const { t } = this.context;

    // Additional translations specific to auth page
    const authTranslations = {
      en: {
        title: "MedAware Dashboard",
        subtitle: "Healthcare Marketing Analytics Platform",
        login: "Login",
        register: "Register",
        loginTitle: "Sign in to your account",
        loginDescription: "Enter your credentials to access your dashboard",
        registerTitle: "Create a new account",
        registerDescription: "Fill out the form to create your account",
        userName: "Username",
        password: "Password",
        confirmPassword: "Confirm Password",
        name: "Name",
        demoCredentials: "Demo credentials: admin / admin123",
        accessDashboard: "Access your dashboard",
        dontHaveAccount: "Don't have an account?",
        alreadyHaveAccount: "Already have an account?",
        heroTitle: "MedAware Dashboard",
        heroSubtitle: "Track and analyze healthcare awareness campaigns",
        feature1: "Track and analyze campaign performance",
        feature2: "Collaborate with team members in real-time",
        feature3: "Generate detailed analytics reports",
        feature4: "Access in multiple languages",
        heroDescription:
          "MedAware helps healthcare marketing teams monitor campaigns, track performance metrics, and improve outreach effectiveness.",
        english: "English",
        spanish: "Español",
        lightMode: "Light Mode",
      },
      es: {
        title: "Panel MedAware",
        subtitle: "Plataforma de Análisis de Marketing Sanitario",
        login: "Iniciar Sesión",
        register: "Registrarse",
        loginTitle: "Inicia sesión en tu cuenta",
        loginDescription: "Ingresa tus credenciales para acceder a tu panel",
        registerTitle: "Crear una nueva cuenta",
        registerDescription: "Completa el formulario para crear tu cuenta",
        userName: "Nombre de Usuario",
        password: "Contraseña",
        confirmPassword: "Confirmar Contraseña",
        name: "Nombre",
        demoCredentials: "Credenciales demo: admin / admin123",
        accessDashboard: "Acceder a tu panel",
        dontHaveAccount: "¿No tienes una cuenta?",
        alreadyHaveAccount: "¿Ya tienes una cuenta?",
        heroTitle: "Panel MedAware",
        heroSubtitle: "Rastrea y analiza campañas de concienciación sanitaria",
        feature1: "Rastrea y analiza el rendimiento de campañas",
        feature2: "Colabora con miembros del equipo en tiempo real",
        feature3: "Genera informes de análisis detallados",
        feature4: "Acceso en múltiples idiomas",
        heroDescription:
          "MedAware ayuda a los equipos de marketing sanitario a monitorear campañas, rastrear métricas de rendimiento y mejorar la efectividad del alcance.",
        english: "English",
        spanish: "Español",
        lightMode: "Modo Claro",
      },
      fr: {
        title: "Tableau de Bord MedAware",
        subtitle: "Plateforme d'Analyse Marketing de Santé",
        login: "Connexion",
        register: "S'inscrire",
        loginTitle: "Connectez-vous à votre compte",
        loginDescription:
          "Entrez vos identifiants pour accéder à votre tableau de bord",
        registerTitle: "Créer un nouveau compte",
        registerDescription: "Remplissez le formulaire pour créer votre compte",
        userName: "Nom d'utilisateur",
        password: "Mot de passe",
        confirmPassword: "Confirmer le mot de passe",
        name: "Nom",
        demoCredentials: "Identifiants de démo: admin / admin123",
        accessDashboard: "Accéder à votre tableau de bord",
        dontHaveAccount: "Vous n'avez pas de compte?",
        alreadyHaveAccount: "Vous avez déjà un compte?",
        heroTitle: "Tableau de Bord MedAware",
        heroSubtitle:
          "Suivez et analysez les campagnes de sensibilisation santé",
        feature1: "Suivez et analysez les performances des campagnes",
        feature2: "Collaborez avec les membres de l'équipe en temps réel",
        feature3: "Générez des rapports d'analyse détaillés",
        feature4: "Accès en plusieurs langues",
        heroDescription:
          "MedAware aide les équipes marketing de santé à surveiller les campagnes, suivre les métriques de performance et améliorer l'efficacité de la sensibilisation.",
        english: "English",
        spanish: "Español",
        lightMode: "Mode Clair",
      },
    };

    const { language } = this.context;
    return authTranslations[language]?.[key] || t(key) || key;
  };

  render() {
    const { isAuthenticated } = this.context;

    if (isAuthenticated) {
      return <Navigate to="/home" replace />;
    }

    const {
      activeTab,
      loginForm,
      registerForm,
      loginError,
      registerError,
      isLoggingIn,
      isRegistering,
    } = this.state;

    const { darkMode, toggleDarkMode, language, changeLanguage } = this.context;

    return (
      <div className={`auth-container ${darkMode ? "dark-mode" : ""}`}>
        {/* Left panel - Auth forms */}
        <div className="auth-left-panel">
          <div className="auth-card">
            <div className="auth-card-content">
              <div className="auth-logo">
                <svg
                  className="auth-logo-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12L11 14L15 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2 className="auth-title">{this.t("title")}</h2>
              <p className="auth-subtitle">{this.t("subtitle")}</p>

              <div className="auth-tabs">
                <div className="auth-tabs-list">
                  <button
                    className={`auth-tab-trigger ${
                      activeTab === "login" ? "active" : ""
                    }`}
                    onClick={() => this.switchTab("login")}
                  >
                    {this.t("login")}
                  </button>
                  <button
                    className={`auth-tab-trigger ${
                      activeTab === "register" ? "active" : ""
                    }`}
                    onClick={() => this.switchTab("register")}
                  >
                    {this.t("register")}
                  </button>
                </div>

                {/* Login Form */}
                {activeTab === "login" && (
                  <div className="loginpage-content">
                    <div className="loginpage-header">
                      <h3 className="loginpage-title">
                        {this.t("loginTitle")}
                      </h3>
                      <p className="loginpage-description">
                        {this.t("loginDescription")}
                      </p>
                    </div>

                    <form
                      onSubmit={this.handleLoginSubmit}
                      className="loginpage-form"
                    >
                      <div className="loginpage-form-group">
                        <label htmlFor="username" className="loginpage-label">
                          {this.t("userName")}
                        </label>
                        <input
                          id="username"
                          name="username"
                          type="text"
                          className="loginpage-input"
                          value={loginForm.username}
                          onChange={this.handleLoginChange}
                          required
                        />
                      </div>

                      <div className="loginpage-form-group">
                        <label htmlFor="password" className="loginpage-label">
                          {this.t("password")}
                        </label>
                        <input
                          id="password"
                          name="password"
                          type="password"
                          className="loginpage-input"
                          value={loginForm.password}
                          onChange={this.handleLoginChange}
                          required
                        />
                      </div>

                      {loginError && (
                        <div className="loginpage-error">{loginError}</div>
                      )}

                      <div className="loginpage-demo-info">
                        {this.t("demoCredentials")}
                      </div>

                      <button
                        type="submit"
                        className="loginpage-button-primary"
                        disabled={isLoggingIn}
                      >
                        {isLoggingIn ? "Logging in..." : this.t("login")}
                      </button>

                      <button
                        type="button"
                        className="loginpage-button-secondary"
                        onClick={this.loginWithDemo}
                        disabled={isLoggingIn}
                      >
                        {this.t("accessDashboard")}
                      </button>
                    </form>

                    <p className="loginpage-switch-text">
                      {this.t("dontHaveAccount")}{" "}
                      <span
                        className="loginpage-switch-link"
                        onClick={() => this.switchTab("register")}
                      >
                        {this.t("register")}
                      </span>
                    </p>
                  </div>
                )}

                {/* Register Form */}
                {activeTab === "register" && (
                  <div className="signuppage-content">
                    <div className="signuppage-header">
                      <h3 className="signuppage-title">
                        {this.t("registerTitle")}
                      </h3>
                      <p className="signuppage-description">
                        {this.t("registerDescription")}
                      </p>
                    </div>

                    <form
                      onSubmit={this.handleRegisterSubmit}
                      className="signuppage-form"
                    >
                      <div className="signuppage-form-group">
                        <label
                          htmlFor="register-name"
                          className="signuppage-label"
                        >
                          {this.t("name")}
                        </label>
                        <input
                          id="register-name"
                          name="name"
                          type="text"
                          className="signuppage-input"
                          value={registerForm.name}
                          onChange={this.handleRegisterChange}
                          required
                        />
                      </div>

                      <div className="signuppage-form-group">
                        <label
                          htmlFor="register-username"
                          className="signuppage-label"
                        >
                          {this.t("userName")}
                        </label>
                        <input
                          id="register-username"
                          name="username"
                          type="text"
                          className="signuppage-input"
                          value={registerForm.username}
                          onChange={this.handleRegisterChange}
                          required
                        />
                      </div>

                      <div className="signuppage-form-group">
                        <label
                          htmlFor="register-password"
                          className="signuppage-label"
                        >
                          {this.t("password")}
                        </label>
                        <input
                          id="register-password"
                          name="password"
                          type="password"
                          className="signuppage-input"
                          value={registerForm.password}
                          onChange={this.handleRegisterChange}
                          required
                        />
                      </div>

                      <div className="signuppage-form-group">
                        <label
                          htmlFor="register-confirm-password"
                          className="signuppage-label"
                        >
                          {this.t("confirmPassword")}
                        </label>
                        <input
                          id="register-confirm-password"
                          name="confirmPassword"
                          type="password"
                          className="signuppage-input"
                          value={registerForm.confirmPassword}
                          onChange={this.handleRegisterChange}
                          required
                        />
                      </div>

                      {registerError && (
                        <div className="signuppage-error">{registerError}</div>
                      )}

                      <button
                        type="submit"
                        className="signuppage-button-primary"
                        disabled={isRegistering}
                      >
                        {isRegistering ? "Registering..." : this.t("register")}
                      </button>
                    </form>

                    <p className="signuppage-switch-text">
                      {this.t("alreadyHaveAccount")}{" "}
                      <span
                        className="signuppage-switch-link"
                        onClick={() => this.switchTab("login")}
                      >
                        {this.t("login")}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              {/* Language & Theme Toggle */}
              <div className="auth-controls">
                <div className="auth-language-buttons">
                  <button
                    onClick={() => changeLanguage("en")}
                    className={`auth-language-button ${
                      language === "en" ? "active" : ""
                    }`}
                  >
                    {this.t("english")}
                  </button>
                  <button
                    onClick={() => changeLanguage("es")}
                    className={`auth-language-button ${
                      language === "es" ? "active" : ""
                    }`}
                  >
                    {this.t("spanish")}
                  </button>
                  <button
                    onClick={() => changeLanguage("fr")}
                    className={`auth-language-button ${
                      language === "fr" ? "active" : ""
                    }`}
                  >
                    Français
                  </button>
                </div>

                <button onClick={toggleDarkMode} className="auth-theme-toggle">
                  🌙 {this.t("lightMode")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel - Hero section */}
        <div className="auth-right-panel">
          <div className="auth-hero-content">
            <h1 className="auth-hero-title">{this.t("heroTitle")}</h1>
            <p className="auth-hero-subtitle">{this.t("heroSubtitle")}</p>

            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <svg
                  className="auth-feature-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{this.t("feature1")}</span>
              </div>
              <div className="auth-feature-item">
                <svg
                  className="auth-feature-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{this.t("feature2")}</span>
              </div>
              <div className="auth-feature-item">
                <svg
                  className="auth-feature-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{this.t("feature3")}</span>
              </div>
              <div className="auth-feature-item">
                <svg
                  className="auth-feature-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{this.t("feature4")}</span>
              </div>
            </div>

            <div className="auth-hero-footer">
              <p className="auth-hero-description">
                {this.t("heroDescription")}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AuthPage;
