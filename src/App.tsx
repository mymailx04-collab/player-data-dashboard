import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './lib/LanguageContext';
import { DataProvider } from './lib/DataContext';
import { ThemeProvider } from './lib/ThemeContext';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { Sidebar } from './components/Sidebar';
import { LanguageSelector } from './components/LanguageSelector';
import { ThemeToggle } from './components/ThemeToggle';
import { Dashboard } from './components/pages/Dashboard';
import { MatchLog } from './components/pages/MatchLog';
import { MatchDetails } from './components/pages/MatchDetails';
import { AnalysisDrills } from './components/pages/AnalysisDrills';
import { DataEntry } from './components/pages/DataEntry';
import { Settings } from './components/pages/Settings';
import { Login } from './components/pages/Login';
import { Register } from './components/pages/Register';
import { AdminLogin } from './components/pages/AdminLogin';
import { AdminDashboard } from './components/pages/AdminDashboard';
import { Toaster } from './components/ui/sonner';
import { Menu } from 'lucide-react';
import { Button } from './components/ui/button';

function AppContent() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [dataEntryOpen, setDataEntryOpen] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    const stored = localStorage.getItem('or-benda-sidebar-collapsed');
    // Auto-collapse on mobile/tablet
    if (window.innerWidth < 1024) return true;
    return stored === 'true';
  });

  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  // Save sidebar state to localStorage (must be before early return to follow Rules of Hooks)
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('or-benda-sidebar-collapsed', String(sidebarCollapsed));
    }
  }, [sidebarCollapsed, isAuthenticated]);

  // Show admin dashboard if admin is logged in
  if (isAdmin) {
    return (
      <>
        <AdminDashboard />
        <Toaster />
      </>
    );
  }

  // Show login/register/admin login screens if not authenticated
  if (!isAuthenticated) {
    if (showAdminLogin) {
      return (
        <>
          <AdminLogin onBackToLogin={() => setShowAdminLogin(false)} />
          <Toaster />
        </>
      );
    }
    if (showRegister) {
      return (
        <>
          <Register onSwitchToLogin={() => setShowRegister(false)} />
          <Toaster />
        </>
      );
    }
    return (
      <>
        <Login
          onSwitchToRegister={() => setShowRegister(true)}
          onSwitchToAdmin={() => setShowAdminLogin(true)}
        />
        <Toaster />
      </>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'matchLog':
        return <MatchLog />;
      case 'matchDetails':
        return <MatchDetails />;
      case 'analysisDrills':
        return <AnalysisDrills />;
      case 'dataEntry':
        setDataEntryOpen(true);
        setCurrentPage('dashboard');
        return <Dashboard />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background relative transition-colors duration-300">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar 
          currentPage={currentPage} 
          onNavigate={setCurrentPage} 
          collapsed={sidebarCollapsed}
          isMobile={false}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarMobileOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarMobileOpen(false)}
          />
          <div className="lg:hidden">
            <Sidebar 
              currentPage={currentPage} 
              onNavigate={(page) => {
                setCurrentPage(page);
                setSidebarMobileOpen(false);
              }}
              collapsed={false}
              isMobile={true}
              onClose={() => setSidebarMobileOpen(false)}
            />
          </div>
        </>
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-4 sm:px-6 lg:px-8 py-3 sm:py-4 transition-colors duration-300">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setSidebarMobileOpen(!sidebarMobileOpen);
                } else {
                  setSidebarCollapsed(!sidebarCollapsed);
                }
              }}
              className="text-foreground hover:text-primary hover:bg-[rgba(253,216,53,0.15)] dark:hover:bg-[rgba(253,216,53,0.25)] transition-all"
            >
              <Menu className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <LanguageSelector />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Data Entry Drawer */}
      {dataEntryOpen && (
        <DataEntry 
          isOpen={dataEntryOpen} 
          onClose={() => setDataEntryOpen(false)} 
        />
      )}

      <Toaster 
        position="top-right"
        expand={true}
        richColors
        closeButton
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <DataProvider>
            <AppContent />
          </DataProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
