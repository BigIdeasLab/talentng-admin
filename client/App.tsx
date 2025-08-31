import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./contexts/AppContext";
import { LoginForm } from "./components/LoginForm";
import { ApiTesterLayout } from "./components/ApiTesterLayout";
import { AdminLayout } from "./components/admin/AdminLayout";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { Toaster } from "./components/ui/toaster";

// Import admin pages (will be created)
import { AdminUsers } from "./pages/admin/AdminUsers";
import { AdminOrganizations } from "./pages/admin/AdminOrganizations";
import { AdminOpportunities } from "./pages/admin/AdminOpportunities";
import { AdminApplications } from "./pages/admin/AdminApplications";
import { AdminLearningResources } from "./pages/admin/AdminLearningResources";
import { AdminMentorship } from "./pages/admin/AdminMentorship";
import { AdminNotifications } from "./pages/admin/AdminNotifications";
import { AdminPayments } from "./pages/admin/AdminPayments";
import { AdminMedia } from "./pages/admin/AdminMedia";
import { AdminAuditLogs } from "./pages/admin/AdminAuditLogs";
import { AdminReports } from "./pages/admin/AdminReports";
import { AdminBadges } from "./pages/admin/AdminBadges";
import { AdminSavedSearches } from "./pages/admin/AdminSavedSearches";
import { AdminVerification } from "./pages/admin/AdminVerification";

function AppContent() {
  const { state } = useApp();

  if (!state.isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <Routes>
      {/* Admin Routes (now default) */}
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="organizations" element={<AdminOrganizations />} />
        <Route path="opportunities" element={<AdminOpportunities />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="learning-resources" element={<AdminLearningResources />} />
        <Route path="mentorship" element={<AdminMentorship />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="badges" element={<AdminBadges />} />
        <Route path="saved-searches" element={<AdminSavedSearches />} />
        <Route path="verification" element={<AdminVerification />} />
      </Route>

      {/* API Tester Route */}
      <Route path="/api-tester" element={<ApiTesterLayout />} />

      {/* Redirect unknown routes to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
        <Toaster />
      </BrowserRouter>
    </AppProvider>
  );
}
