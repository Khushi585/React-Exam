import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const auth = useSelector(s => s.auth);
  const location = useLocation();
  if (!auth.user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  return children;
}
