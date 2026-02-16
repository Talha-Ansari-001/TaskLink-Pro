import { Navigate } from "react-router-dom";
import { useMemo } from "react";

const FIFTEEN_MIN_MS = 15 * 60 * 1000;

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("authToken");
  const loginTime = localStorage.getItem("loginTime");

  const age = useMemo(() => {
    if (!loginTime) return Infinity;
    // eslint-disable-next-line react-hooks/purity
    return Date.now() - Number(loginTime);
  }, [loginTime]);

  if (!token || age > FIFTEEN_MIN_MS) {
    localStorage.clear();
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
