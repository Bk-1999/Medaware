import React, { Component } from "react";
import { AppContext } from "../AppContext";
import AuthPage from "../AuthPage";
import MainLayout from "../MainLayout";

class Home extends Component {
  static contextType = AppContext;

  render() {
    const { isAuthenticated } = this.context;

    // Show AuthPage if not authenticated, MainLayout if authenticated
    return isAuthenticated ? <MainLayout /> : <AuthPage />;
  }
}

export default Home;
