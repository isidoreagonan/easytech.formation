
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/50 border-t-2 border-cyber-blue/30 mt-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-cyber-blue/10 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="font-orbitron">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">EASYTECH 3.0</h3>
              <p className="text-sm text-cyber-blue">Académie Digitale Ultra-Avancée</p>
            </div>
            <p className="text-gray-400 text-sm">Révolutionnez votre carrière digitale avec nos formations IA de pointe.</p>
            <div className="flex space-x-4">
               <a href="https://wa.me/22957385885" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-neon-green transition-colors">
                <span className="sr-only">WhatsApp</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.75 13.96c.25.13.43.2.5.28.07.08.1.18.1.28.02.1-.02.23-.05.38-.03.15-.2.43-.38.73-.18.3-.43.6-.78.88-.35.28-.75.43-1.2.45-.45.02-.93-.05-1.43-.23-.5-.18-1.15-.55-1.9-1.1-1.03-.78-1.85-1.7-2.4-2.7-.53-1-.8-2.04-.78-3.03.02-1 .3-1.8.8-2.4.5-.6 1.15-.9 1.9-1 .18-.03.4-.05.65-.05.25,0,.48.02.7.05.22.03.4.1.5.2s.15.2.18.3c.03.1.02.22-.02.35-.03.13-.08.28-.15.43-.07.15-.15.3-.25.43-.1.13-.2.25-.3.35-.1.1-.2.18-.28.2-.08.03-.18.02-.28-.02-.1-.03-.2-.08-.3-.13-.1-.05-.2-.1-.3-.15s-.2-.1-.28-.13c-.08-.03-.15-.03-.22-.02-.07,0-.13.02-.2.03-.07.02-.13.05-.2.08-.07.03-.13.07-.2.1-.07.05-.12.1-.18.15-.05.05-.1.1-.15.18-.05.07-.08.13-.1.2-.03.07-.03.13-.02.2,0,.07.02.13.03.2.02.07.05.13.08.2.03.07.07.12.1.18.05.05.1.1.18.15.07.05.15.08.23.1.08.03.18.03.28.02.1-.02.2-.05.3-.1.1-.05.2-.1.3-.18.1-.07.18-.13.25-.2.07-.05.15-.1.2-.13.07-.03.13-.03.2,0,.07.02.13.05.2.08.07.03.13.07.2.13.07.05.12.12.15.2.03.08.05.18.05.28,0,.1-.02.2-.05.28-.03.1-.1.2-.18.3-.08.1-.18.18-.28.25z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cyber-blue tracking-wider uppercase">Formations</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/courses" className="text-base text-gray-400 hover:text-white transition-colors">Toutes les Formations</Link></li>
              <li><Link to="/courses" className="text-base text-gray-400 hover:text-white transition-colors">Canva Pro Mastery</Link></li>
              <li><Link to="/courses" className="text-base text-gray-400 hover:text-white transition-colors">Veo3 IA Creator</Link></li>
              <li><Link to="/courses" className="text-base text-gray-400 hover:text-white transition-colors">Pack Ultime Elite</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cyber-blue tracking-wider uppercase">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/ai-assistant" className="text-base text-gray-400 hover:text-white transition-colors">Assistant IA 3.0</Link></li>
              <li><Link to="/contact" className="text-base text-gray-400 hover:text-white transition-colors">Contact Ultra-Rapide</Link></li>
              <li><Link to="/subscriptions" className="text-base text-gray-400 hover:text-white transition-colors">Mes Abonnements</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-cyber-blue tracking-wider uppercase">Contact Direct</h3>
            <div className="mt-4 space-y-3 text-base text-gray-400">
                <p><a href="https://wa.me/22957385885" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">📱 +229 57 38 58 85</a></p>
                <p><a href="mailto:isidoreagonan@gmail.com" className="hover:text-white transition-colors">📧 isidoreagonan@gmail.com</a></p>
                <p className="text-neon-green">⏰ Support 7j/7 • Réponse {'<'} 2h</p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-cyber-blue/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} EASYTECH 3.0 — Créé avec ❤️ par Isidore AGONAN.</p>
          <p className="mt-4 md:mt-0"><span className="px-2 py-1 bg-cyber-blue/20 text-cyber-blue rounded-md">v3.0 Ultra-Tech</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
