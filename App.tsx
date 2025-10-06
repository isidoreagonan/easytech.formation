
import React, { useState, createContext, useCallback } from 'react';
import { HashRouter, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import AIAssistantPage from './pages/AIAssistantPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AIWidget from './components/AIWidget';
import ParticleCanvas from './components/ParticleCanvas';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export const AuthContext = createContext<{
  currentUser: any;
  setCurrentUser: React.Dispatch<React.SetStateAction<any>>;
}>({
  currentUser: null,
  setCurrentUser: () => {},
});

export const ToastContext = createContext<{
  addToast: (message: string, type: Toast['type']) => void;
}>({
  addToast: () => {},
});

const AppLayout = () => (
  <div className="relative z-10">
    <Header />
    <main className="pt-[64px]">
      <Outlet />
    </main>
    <Footer />
    <AIWidget />
  </div>
);

const ToastContainer: React.FC<{ toasts: Toast[]; removeToast: (id: number) => void }> = ({ toasts, removeToast }) => {
  const toastStyles = {
    success: 'border-l-4 border-neon-green',
    error: 'border-l-4 border-plasma-pink',
    warning: 'border-l-4 border-quantum-yellow',
    info: 'border-l-4 border-cyber-blue',
  };
  const iconMap = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  };

  return (
    <div className="fixed top-20 right-5 z-[10001] space-y-3">
      {toasts.map(toast => (
        <div 
          key={toast.id}
          className={`tech-toast-container ${toastStyles[toast.type]} bg-slate-800/90 backdrop-blur-md text-white p-4 rounded-lg shadow-lg flex items-center space-x-3 animate-slideInRight`}
          onClick={() => removeToast(toast.id)}
        >
          <span>{iconMap[toast.type]}</span>
          <p>{toast.message}</p>
        </div>
      ))}
    </div>
  );
};

function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast['type']) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 6000);
  }, []);

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };
  
  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      <ToastContext.Provider value={{ addToast }}>
        <div className="bg-slate-950 text-gray-300 min-h-screen">
          <div id="matrix-bg" className="fixed inset-0 z-[-2] bg-slate-950 overflow-hidden"></div>
          <ParticleCanvas />
          <HashRouter>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/subscriptions" element={<SubscriptionsPage />} />
                <Route path="/ai-assistant" element={<AIAssistantPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
              </Route>
            </Routes>
          </HashRouter>
          <ToastContainer toasts={toasts} removeToast={removeToast} />
        </div>
      </ToastContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;
