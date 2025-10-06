
import React, { useState, useContext, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';

const Header: React.FC = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener('hashchange', closeMenu);
    return () => window.removeEventListener('hashchange', closeMenu);
  }, []);

  const handleAuthClick = () => {
    if (currentUser) {
      navigate('/subscriptions');
    } else {
      navigate('/login');
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue shadow-lg shadow-cyber-blue/20'
        : 'text-gray-400 hover:bg-slate-800/50 hover:text-cyber-blue'
    }`;
  
  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 rounded-md text-base font-medium ${
      isActive ? 'bg-cyber-blue text-slate-900' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-cyber-blue/30 shadow-lg shadow-cyber-blue/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0">
              <div className="font-orbitron">
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">EASYTECH</h1>
                <p className="text-xs text-neon-green">v3.0 Ultra-Tech</p>
              </div>
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>🏠 Accueil</NavLink>
              <NavLink to="/courses" className={navLinkClass}>🎓 Formations</NavLink>
              <NavLink to="/subscriptions" className={navLinkClass}>📊 Mes Abonnements</NavLink>
              <NavLink to="/about" className={navLinkClass}>ℹ️ À propos</NavLink>
              <NavLink to="/contact" className={navLinkClass}>📞 Contact</NavLink>
              <button onClick={handleAuthClick} className="ml-4 px-4 py-2 rounded-md text-sm font-medium text-white bg-gradient-to-r from-cyber-blue to-electric-purple hover:from-cyber-blue/80 hover:to-electric-purple/80 transition-all duration-300 shadow-md shadow-cyber-blue/30 hover:shadow-lg hover:shadow-cyber-blue/40 transform hover:-translate-y-0.5">
                {currentUser ? '👤 Mon Compte' : '🔐 Connexion'}
              </button>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setMenuOpen(!isMenuOpen)} type="button" className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileNavLinkClass}>Accueil</NavLink>
            <NavLink to="/courses" className={mobileNavLinkClass}>Formations</NavLink>
            <NavLink to="/subscriptions" className={mobileNavLinkClass}>Mes Abonnements</NavLink>
            <NavLink to="/about" className={mobileNavLinkClass}>À propos</NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass}>Contact</NavLink>
            <button onClick={handleAuthClick} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-white bg-cyber-blue hover:bg-cyber-blue/80 mt-2">
              {currentUser ? 'Mon Compte' : 'Connexion'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
