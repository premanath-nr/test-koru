import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ToastProvider } from "./components/common/ToastContext.jsx";
import { regionHref } from "./regions.js";
import { UsRoutes } from "./routes/UsRoutes.jsx";

function ToUs() {
  return <Navigate to={regionHref("us", "/")} replace />;
}

function LegacyUsRedirect() {
  const { pathname } = useLocation();
  const tail = pathname.replace(/^\/(us|india|en-in|global)/, "") || "/";
  return <Navigate to={regionHref("us", tail === "/" ? "/" : tail)} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<ToUs />} />
        <Route path="/en-us/*" element={<UsRoutes />} />
        <Route path="/us/*" element={<LegacyUsRedirect />} />
        <Route path="/en-in/*" element={<LegacyUsRedirect />} />
        <Route path="/india/*" element={<LegacyUsRedirect />} />
        <Route path="/global" element={<ToUs />} />
        <Route path="*" element={<ToUs />} />
      </Routes>
    </ToastProvider>
  );
}
