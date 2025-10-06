
import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">
                    À Propos d'EASYTECH 3.0
                </h1>
                <p className="mt-4 text-lg text-gray-300">
                    La révolution de l'éducation digitale en Afrique par l'intelligence artificielle.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
                <div className="bg-slate-800/50 border border-cyber-blue/20 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold text-cyber-blue mb-4">🚀 Notre Mission Révolutionnaire</h2>
                    <p className="text-gray-300 leading-relaxed">
                        EASYTECH 3.0 représente l'évolution ultime de l'éducation digitale. Créée par <strong>Isidore AGONAN</strong>, notre plateforme ultra-avancée démocratise l'accès aux compétences digitales de pointe en Afrique. Nous sommes un écosystème technologique complet qui transforme des débutants en experts du digital grâce à l'IA, au suivi personnalisé, et aux outils les plus avancés du marché.
                    </p>
                </div>
                <div className="bg-slate-800/50 border border-electric-purple/20 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold text-electric-purple mb-4">👨‍💻 Isidore AGONAN, le Créateur</h2>
                    <p className="text-gray-300 leading-relaxed">
                        Expert en IA, création de contenu, et entrepreneuriat digital, Isidore a révolutionné l'apprentissage en proposant un suivi personnalisé unique. Avec plus de 1000 étudiants formés et un taux de satisfaction de 98%, sa vision est de donner à chacun les moyens de réussir dans l'économie numérique.
                    </p>
                </div>
            </div>

             <div className="text-center">
                <h2 className="text-3xl font-orbitron font-bold text-cyber-blue mb-8">Fonctionnalités Ultra-Avancées</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FeatureCard icon="🤖" title="IA Secrètes Exclusives" description="Accès aux outils IA les plus avancés et techniques cachées du marché." />
                    <FeatureCard icon="🌐" title="Sites IA Personnalisés" description="Sites web créés automatiquement pour votre business avec IA intégrée." />
                    <FeatureCard icon="👨‍🏫" title="Suivi VIP Personnel" description="Accompagnement direct avec Isidore via Discord et mentoring 1-on-1." />
                    <FeatureCard icon="💎" title="Communauté Elite" description="Accès Discord VIP avec les meilleurs étudiants et networking exclusif." />
                    <FeatureCard icon="⚡" title="Support Ultra-Rapide" description="Réponse garantie sous 2h, support technique 24/7 et aide prioritaire." />
                    <FeatureCard icon="🚀" title="Mises à Jour Perpétuelles" description="Accès à vie aux nouvelles formations et outils émergents." />
                </div>
            </div>
        </div>
    );
};

const FeatureCard: React.FC<{ icon: string, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 text-center transform hover:-translate-y-2 transition-transform duration-300">
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-400">{description}</p>
    </div>
);


export default AboutPage;
