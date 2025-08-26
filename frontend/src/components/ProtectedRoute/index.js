import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import { AppContext } from "../AppContext";

class ProtectedRoute extends Component {
  static contextType = AppContext;

  render() {
    const { isAuthenticated } = this.context;
    const { children } = this.props;

    // If user is authenticated, show the protected content
    // If not authenticated, redirect to login page
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  }
}

export default ProtectedRoute;
