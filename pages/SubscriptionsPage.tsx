
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { COURSES_DATA } from '../constants';

const SubscriptionsPage: React.FC = () => {
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();

    // Mock data for subscriptions
    const mockSubscriptions = [
        { id: 'sub1', courseId: 'canva-pro', status: 'active', date: '2023-10-01' },
        { id: 'sub2', courseId: 'pack-pro', status: 'pending_validation', date: '2023-10-15' },
    ];
    
    if (!currentUser) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center">
                <div>
                    <h2 className="text-2xl font-bold text-quantum-yellow mb-4">Accès Restreint</h2>
                    <p className="text-gray-300 mb-6">Veuillez vous connecter pour voir vos abonnements.</p>
                    <button onClick={() => navigate('/login')} className="px-6 py-2 font-semibold text-white bg-gradient-to-r from-cyber-blue to-electric-purple rounded-lg">
                        Se Connecter
                    </button>
                </div>
            </div>
        );
    }
    
    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'active': return 'bg-neon-green/20 text-neon-green border-neon-green';
            case 'pending_validation': return 'bg-quantum-yellow/20 text-quantum-yellow border-quantum-yellow';
            default: return 'bg-gray-500/20 text-gray-400 border-gray-500';
        }
    };
    
    const getStatusText = (status: string) => {
        switch (status) {
            case 'active': return 'Actif';
            case 'pending_validation': return 'En attente';
            default: return 'Inconnu';
        }
    };


    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">
                Mon Espace Étudiant
            </h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <StatCard title="Formations Actives" value="1" />
                <StatCard title="Progression" value="35%" />
                <StatCard title="Temps d'Étude" value="15h" />
                <StatCard title="Certificats" value="0" />
            </div>

            {/* Subscriptions List */}
            <div className="bg-slate-800/50 border border-cyber-blue/20 rounded-lg p-6">
                 <h2 className="text-2xl font-bold text-cyber-blue mb-6">Mes Formations</h2>
                 <div className="space-y-4">
                     {mockSubscriptions.map(sub => {
                        const course = COURSES_DATA[sub.courseId];
                        if (!course) return null;
                        return (
                             <div key={sub.id} className="bg-slate-900/70 p-4 rounded-lg flex flex-col md:flex-row items-center gap-4 border border-slate-700">
                                <img src={course.image} alt={course.name} className="w-32 h-20 object-cover rounded-md" />
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg text-white">{course.name}</h3>
                                    <p className="text-sm text-gray-400">Inscrit le: {sub.date}</p>
                                </div>
                                <div>
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusStyles(sub.status)}`}>
                                        {getStatusText(sub.status)}
                                    </span>
                                </div>
                                {sub.status === 'active' &&
                                    <button className="px-4 py-2 text-sm font-semibold bg-cyber-blue text-slate-900 rounded-md hover:bg-cyber-blue/80 transition-colors">
                                        Accéder au Cours
                                    </button>
                                }
                            </div>
                        )
                     })}
                 </div>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ title: string, value: string }> = ({ title, value }) => (
    <div className="bg-slate-800/50 border border-cyber-blue/20 rounded-lg p-6 text-center">
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-cyber-blue mt-2">{value}</p>
    </div>
);


export default SubscriptionsPage;
