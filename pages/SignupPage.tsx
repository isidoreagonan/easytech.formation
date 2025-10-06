
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { ToastContext } from '../App';

const SignupPage: React.FC = () => {
    const [name, setName] = useState('');
    const [country, setCountry] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { setCurrentUser } = useContext(AuthContext);
    const { addToast } = useContext(ToastContext);
    const navigate = useNavigate();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        if (password.length < 6) {
            addToast('Le mot de passe doit contenir au moins 6 caractères.', 'error');
            return;
        }
        setLoading(true);
        // Mock signup logic
        setTimeout(() => {
            if (email && password && name && country) {
                const mockUser = { email, displayName: name };
                setCurrentUser(mockUser);
                addToast('✨ Compte créé avec succès ! Bienvenue !', 'success');
                navigate('/subscriptions');
            } else {
                 addToast('❌ Erreur: Veuillez remplir tous les champs.', 'error');
            }
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-grid-electric-purple/10 p-4">
            <div className="w-full max-w-md bg-slate-800/50 backdrop-blur-lg border border-electric-purple/30 rounded-lg shadow-2xl shadow-electric-purple/50 p-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-orbitron font-bold text-electric-purple">Créer un Compte</h1>
                    <p className="text-gray-400 mt-2">Rejoignez la communauté d'élite EASYTECH.</p>
                </div>
                <form onSubmit={handleSignup} className="space-y-4">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nom Complet</label>
                        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-electric-purple focus:border-electric-purple" />
                    </div>
                     <div>
                        <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-2">Pays</label>
                        <input id="country" type="text" value={country} onChange={(e) => setCountry(e.target.value)} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-electric-purple focus:border-electric-purple" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Adresse Email</label>
                        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-electric-purple focus:border-electric-purple" />
                    </div>
                    <div>
                        <label htmlFor="password"  className="block text-sm font-medium text-gray-300 mb-2">Mot de Passe</label>
                        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-electric-purple focus:border-electric-purple" />
                    </div>
                    <button type="submit" disabled={loading} className="w-full mt-4 px-6 py-3 font-semibold text-white bg-gradient-to-r from-electric-purple to-plasma-pink rounded-lg shadow-lg shadow-electric-purple/40 hover:shadow-electric-purple/50 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? 'Création en cours...' : 'S\'inscrire'}
                    </button>
                </form>
                 <div className="text-center mt-6 text-sm">
                    <p className="text-gray-400">
                        Déjà un compte? <Link to="/login" className="font-medium text-electric-purple hover:text-electric-purple/80">Se connecter</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
