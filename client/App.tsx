import { BrowserRouter } from "react-router-dom";
import { AppProvider, useApp } from './contexts/AppContext';
import { LoginForm } from './components/LoginForm';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { Toaster } from './components/ui/toaster';

function AppContent() {
  const { state } = useApp();

  if (!state.isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="h-screen bg-gray-50 flex">
      <Sidebar />
      <MainContent />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppContent />
        <Toaster />
      </AppProvider>
    </BrowserRouter>
  );
}
