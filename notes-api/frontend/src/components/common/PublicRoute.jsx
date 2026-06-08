// src/components/common/PublicRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Spinner from "./Spinner";

// Redirect authenticated users away from login/register
const PublicRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Spinner fullscreen />;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return <Outlet />;
};

export default PublicRoute;
