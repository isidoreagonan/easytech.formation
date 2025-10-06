
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { ToastContext } from '../App';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { setCurrentUser } = useContext(AuthContext);
    const { addToast } = useContext(ToastContext);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Mock login logic
        setTimeout(() => {
            if (email && password) {
                const mockUser = { email, displayName: email.split('@')[0] };
                setCurrentUser(mockUser);
                addToast('🚀 Connexion réussie ! Bienvenue sur EASYTECH 3.0', 'success');
                navigate('/subscriptions');
            } else {
                addToast('❌ Erreur de connexion: Email ou mot de passe invalide.', 'error');
            }
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-grid-cyber-blue/10 p-4">
            <div className="w-full max-w-md bg-slate-800/50 backdrop-blur-lg border border-cyber-blue/30 rounded-lg shadow-2xl shadow-cyber-blue/50 p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-orbitron font-bold text-cyber-blue">Connexion</h1>
                    <p className="text-gray-400 mt-2">Accédez à votre espace étudiant.</p>
                </div>
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Adresse Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue"
                        />
                    </div>
                    <div>
                        <label htmlFor="password"  className="block text-sm font-medium text-gray-300 mb-2">Mot de Passe</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="w-full px-6 py-3 font-semibold text-white bg-gradient-to-r from-cyber-blue to-electric-purple rounded-lg shadow-lg shadow-cyber-blue/40 hover:shadow-cyber-blue/50 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? 'Connexion en cours...' : 'Se Connecter'}
                    </button>
                </form>
                <div className="text-center mt-6 text-sm">
                    <p className="text-gray-400">
                        Pas encore de compte? <Link to="/signup" className="font-medium text-cyber-blue hover:text-cyber-blue/80">S'inscrire</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
