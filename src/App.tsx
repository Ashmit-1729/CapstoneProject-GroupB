import { Suspense, lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Flex, Spin } from "antd";

import { AppContextProvider } from "./context/appContext";
import ThemeProvider from "./theme/antdTheme";
import PrivateRoutes from "./protected_routes/ProtectedRoutes";

import LoginPage from "./components/Login";
import Dashboard from "./components/Dashboard";

const RegisterPage = lazy(() => import("./components/Register"));
const ForgetPage = lazy(() => import("./components/ForgetPass"));
const Assets = lazy(() => import("./components/Assets"));
const MaintenanceOrders = lazy(() => import("./components/MaintenanceOrders"));
const WorkInstructions = lazy(() => import("./components/WorkInstructions"));
const MyRequests = lazy(() => import("./components/MyRequests"));


const Profile = lazy(() => import("./components/Profile").then(m => ({ default: m.Profile })));

const NotFoundPage = lazy(() => import("./utils/404"));
const NoAccessPage = lazy(() => import("./utils/403"));

const GlobalLoader = () => (
  <Flex justify="center" align="center" style={{ height: "100vh" }}>
    <Spin size="large" tip="Loading page" />
  </Flex>
);

function App() {
  return (
    <div className="App">
      <AppContextProvider>
        <Router>
          <ThemeProvider>
            <Suspense fallback={<GlobalLoader />}>
              <Routes>
                
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forget-password/:token" element={<ForgetPage />} />

                <Route element={<PrivateRoutes />}>
                  <Route path="/assets" element={<Assets />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/maintenance-orders" element={<MaintenanceOrders />} />
                  <Route path="/work-instructions" element={<WorkInstructions />} />
                  <Route path="/requests" element={<MyRequests />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>

                <Route path="/403" element={<NoAccessPage />} />
                <Route path="*" element={<NotFoundPage />} />
                
              </Routes>
            </Suspense>
          </ThemeProvider>
        </Router>
      </AppContextProvider>
    </div>
  );
}

export default App;