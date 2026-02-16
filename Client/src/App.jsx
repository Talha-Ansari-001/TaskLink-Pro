import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Contacts from "./pages/Contacts.jsx";
import Address from "./pages/Address.jsx";
import Tasks from "./pages/Tasks.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function LayoutWithHeader({ children }) {
  const location = useLocation();
  const hideHeaderOn = ["/"];
  const shouldHideHeader = hideHeaderOn.includes(location.pathname);

  return (
    <div className="app-root">
      {!shouldHideHeader && <Header />}
      {children}
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LayoutWithHeader>
            <Login />
          </LayoutWithHeader>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <LayoutWithHeader>
              <Dashboard />
            </LayoutWithHeader>
          </ProtectedRoute>
        }
      />

      <Route
        path="/contacts"
        element={
          <ProtectedRoute>
            <LayoutWithHeader>
              <Contacts />
            </LayoutWithHeader>
          </ProtectedRoute>
        }
      />

      <Route
        path="/address"
        element={
          <ProtectedRoute>
            <LayoutWithHeader>
              <Address />
            </LayoutWithHeader>
          </ProtectedRoute>
        }
      />


      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <LayoutWithHeader>
              <Tasks />
            </LayoutWithHeader>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
