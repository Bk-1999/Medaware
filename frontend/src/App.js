import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./components/AppContext";
import AuthPage from "./components/AuthPage";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <div className="App">
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Login route - accessible when not authenticated */}
          <Route path="/login" element={<AuthPage />} />

          {/* Protected home route - only accessible when authenticated */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          />

          {/* Catch all route - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </AppProvider>
  );
}

export default App;
