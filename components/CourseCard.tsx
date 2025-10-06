
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseOrPackage, Course, Package } from '../types';
import { AuthContext, ToastContext } from '../App';

const CourseCard: React.FC<{ course: CourseOrPackage }> = ({ course }) => {
    const isPackage = course.category === 'packages';
    
    if (isPackage) {
        return <PackageCard pkg={course as Package} />;
    } else {
        return <StandardCourseCard course={course as Course} />;
    }
};

const handlePayment = (courseName: string, amount: number, authContext: any, toastContext: any, navigate: Function) => {
    if (!authContext.currentUser) {
        toastContext.addToast('Veuillez vous connecter avant de procéder au paiement', 'warning');
        navigate('/login');
        return;
    }
    toastContext.addToast(`Initialisation du paiement pour ${courseName}...`, 'info');
    // Mock payment logic
    setTimeout(() => {
        toastContext.addToast(`Paiement de ${amount} FCFA pour ${courseName} réussi !`, 'success');
        navigate('/subscriptions');
    }, 2000);
};

const StandardCourseCard: React.FC<{ course: Course }> = ({ course }) => {
    const authContext = useContext(AuthContext);
    const toastContext = useContext(ToastContext);
    const navigate = useNavigate();

    return (
        <div className="bg-slate-800/50 border border-cyber-blue/30 rounded-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300 shadow-lg shadow-cyber-blue/20 hover:shadow-cyber-blue/30">
            <img src={course.image} alt={course.name} className="w-full h-48 object-cover"/>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold font-orbitron text-cyber-blue">{course.name}</h3>
                <p className="text-gray-400 text-sm mt-2 flex-grow">{course.description}</p>
                <div className="mt-4 text-xs space-y-2 text-gray-300">
                    <p>⏱️ {course.duration}</p>
                    <p>📋 {course.modules} modules</p>
                    <p>🏆 {course.certificates}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-cyber-blue/20">
                    <p className="text-3xl font-bold text-white">{course.price} <span className="text-lg font-normal text-gray-400">{course.currency}</span></p>
                </div>
                <button onClick={() => handlePayment(course.name, course.price, authContext, toastContext, navigate)} className="mt-4 w-full px-6 py-3 font-semibold text-white bg-gradient-to-r from-cyber-blue to-electric-purple rounded-lg shadow-md shadow-cyber-blue/30 hover:shadow-lg hover:shadow-cyber-blue/40 transform hover:-translate-y-0.5 transition-all duration-300">
                    💳 Payer & Accéder
                </button>
            </div>
        </div>
    );
};

const PackageCard: React.FC<{ pkg: Package }> = ({ pkg }) => {
    const authContext = useContext(AuthContext);
    const toastContext = useContext(ToastContext);
    const navigate = useNavigate();
    const isPopular = pkg.popular;
    
    return (
        <div className={`relative bg-slate-800/50 border-2 ${isPopular ? 'border-electric-purple' : 'border-cyber-blue/30'} rounded-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300 shadow-lg ${isPopular ? 'shadow-electric-purple/30 hover:shadow-electric-purple/40' : 'shadow-cyber-blue/20 hover:shadow-cyber-blue/30'}`}>
            {isPopular && <div className="absolute top-4 -right-10 transform rotate-45 bg-gradient-to-r from-electric-purple to-plasma-pink text-white text-xs font-bold px-8 py-1">POPULAIRE</div>}
            <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover"/>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className={`text-xl font-bold font-orbitron ${isPopular ? 'text-electric-purple' : 'text-cyber-blue'}`}>{pkg.name}</h3>
                <p className="text-gray-400 text-sm mt-2 flex-grow">{pkg.description}</p>
                <ul className="mt-4 space-y-2 text-sm">
                    {pkg.includes.slice(0, 3).map((item, i) => <li key={i} className="flex items-start"><span className="text-neon-green mr-2">✓</span> {item}</li>)}
                     <li><span className="text-gray-500 ml-5">et plus...</span></li>
                </ul>
                <div className="mt-4 pt-4 border-t border-cyber-blue/20">
                    <div className="flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-white">{pkg.price} <span className="text-lg font-normal text-gray-400">{pkg.currency}</span></p>
                        <p className="text-gray-500 line-through">{pkg.original_price} {pkg.currency}</p>
                    </div>
                    <p className="text-sm text-neon-green">Économisez {pkg.savings} {pkg.currency}</p>
                </div>
                 <button onClick={() => handlePayment(pkg.name, pkg.price, authContext, toastContext, navigate)} className={`mt-4 w-full px-6 py-3 font-semibold text-white rounded-lg shadow-md transform hover:-translate-y-0.5 transition-all duration-300 ${isPopular ? 'bg-gradient-to-r from-electric-purple to-plasma-pink shadow-electric-purple/30 hover:shadow-lg hover:shadow-electric-purple/40' : 'bg-gradient-to-r from-cyber-blue to-electric-purple shadow-cyber-blue/30 hover:shadow-lg hover:shadow-cyber-blue/40'}`}>
                    {isPopular ? '👑 Rejoindre l\'Elite VIP' : '🚀 Commander le Pack Pro'}
                </button>
            </div>
        </div>
    );
};

export default CourseCard;
