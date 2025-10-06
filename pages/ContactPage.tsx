
import React, { useState, useContext } from 'react';
import { ToastContext } from '../App';

const ContactPage: React.FC = () => {
    const { addToast } = useContext(ToastContext);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        // Mock form submission
        setTimeout(() => {
            setLoading(false);
            addToast('Message envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
            (e.target as HTMLFormElement).reset();
        }, 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">
                    Contact Ultra-Rapide
                </h1>
                <p className="mt-4 text-lg text-gray-300">
                    Support premium 24/7 • Réponse garantie sous 2 heures.
                </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <ContactMethod 
                        icon="📱" 
                        title="WhatsApp Premium" 
                        description="Support instantané avec Isidore" 
                        contact="+229 57 38 58 85" 
                        link="https://wa.me/22957385885"
                        isPriority={true}
                    />
                    <ContactMethod 
                        icon="📧" 
                        title="Email Direct" 
                        description="Réponse sous 24h garantie" 
                        contact="isidoreagonan@gmail.com"
                        link="mailto:isidoreagonan@gmail.com"
                    />
                     <ContactMethod 
                        icon="🤖" 
                        title="Assistant IA 3.0" 
                        description="Réponses instantanées 24/7" 
                        contact="Intelligence artificielle avancée"
                        link="#/ai-assistant"
                    />
                </div>
                <div className="bg-slate-800/50 border border-cyber-blue/30 p-8 rounded-lg">
                    <h2 className="text-2xl font-bold text-cyber-blue mb-6">Envoyer un Message Direct</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <InputField id="name" label="Nom Complet" type="text" required />
                        <InputField id="email" label="Email de Contact" type="email" required />
                         <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">Sujet</label>
                            <select id="subject" name="subject" required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue">
                                <option>Informations sur les formations</option>
                                <option>Support technique</option>
                                <option>Questions de paiement</option>
                                <option>Autre demande</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Votre Message</label>
                            <textarea id="message" name="message" rows={4} required className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue"></textarea>
                        </div>
                        <button type="submit" disabled={loading} className="w-full px-6 py-3 font-semibold text-white bg-gradient-to-r from-cyber-blue to-electric-purple rounded-lg shadow-lg shadow-cyber-blue/40 hover:shadow-cyber-blue/50 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                            {loading ? 'Envoi...' : '🚀 Envoyer le Message'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const ContactMethod: React.FC<{icon: string, title: string, description: string, contact: string, link: string, isPriority?: boolean}> = ({icon, title, description, contact, link, isPriority}) => (
    <a href={link} target={link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className={`block p-6 bg-slate-800/50 border ${isPriority ? 'border-neon-green/50' : 'border-slate-700'} rounded-lg hover:border-cyber-blue hover:-translate-y-1 transition-all duration-300`}>
        <div className="flex items-center gap-4">
            <div className="text-4xl">{icon}</div>
            <div>
                <h3 className={`text-lg font-bold ${isPriority ? 'text-neon-green' : 'text-white'}`}>{title}</h3>
                <p className="text-sm text-gray-400">{description}</p>
                <p className="text-sm text-cyber-blue mt-1">{contact}</p>
            </div>
        </div>
    </a>
);

const InputField: React.FC<{id: string, label: string, type: string, required?: boolean}> = ({id, label, type, required}) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input type={type} id={id} name={id} required={required} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue" />
    </div>
);

export default ContactPage;
