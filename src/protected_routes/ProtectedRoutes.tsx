import { useEffect } from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAppContext } from "src/context/appContext";
import AppLayout from "src/layout";
import { authService } from "src/services/authService";
import NotAccessPage from "src/utils/403";

const PrivateRoutes = () => {
  const { userDetails, setUserDetails } = useAppContext();
  const location = useLocation();
  const sessionId = authService.getSessionToken();

  // 2. Valid Entitelment: notification of not having permission.

  useEffect(() => {
    let details = sessionStorage.getItem("userDetails");
    if (details) {
      setUserDetails(JSON.parse(details ?? ""));
    }
  }, []);

  if (!sessionId) {
    return <Navigate to="/login" replace />;
  }

  const serviceRouteMap: Record<string, string> = {
    "/maintenance-orders": "Maintenance Orders",
    "/work-instructions": "Work Instructions",
    "/requests": "My Requests",
    "/profile": "Profile"
  };

  const requiredService = serviceRouteMap[location.pathname];

  if (requiredService) {
    const hasAccess = userDetails?.services?.includes(requiredService);

    if (!hasAccess) {
      return <NotAccessPage />;
    }
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  )
};

export default PrivateRoutes;
