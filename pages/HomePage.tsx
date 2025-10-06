import React from 'react';
import { Link } from 'react-router-dom';
import { COURSES_DATA, TESTIMONIALS_DATA } from '../constants';
import { CourseOrPackage, Testimonial } from '../types';
import CourseCard from '../components/CourseCard';

const HomePage: React.FC = () => {
    const featuredCourses = Object.values(COURSES_DATA).slice(0, 3);

    return (
        <div className="space-y-16 md:space-y-24">
            {/* Hero Section */}
            <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center text-center overflow-hidden">
                <img 
                    src="https://i.postimg.cc/g0pRjzrM/collage-d-arriere-plan-de-programmation.jpg" 
                    alt="Collage d'arrière-plan de programmation" 
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    aria-hidden="true"
                />
                <div className="absolute inset-0 bg-slate-950/70 z-1"></div>
                <div className="relative z-10 p-4">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-electric-purple to-plasma-pink animate-gradient-x bg-[length:200%_auto]">
                        Passez au NIVEAU PRO
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                        Accédez aux formations ultra-avancées, outils PRO exclusifs, et IA secrètes. Rejoignez la révolution digitale avec <strong>EASYTECH 3.0</strong>.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/courses" className="w-full sm:w-auto px-8 py-3 font-semibold text-white bg-gradient-to-r from-cyber-blue to-electric-purple rounded-lg shadow-lg shadow-cyber-blue/40 hover:shadow-cyber-blue/50 transform hover:-translate-y-1 transition-all duration-300">
                            🚀 Découvrir les Formations
                        </Link>
                        <Link to="/signup" className="w-full sm:w-auto px-8 py-3 font-semibold text-cyber-blue bg-slate-800/50 border-2 border-cyber-blue rounded-lg hover:bg-cyber-blue hover:text-slate-950 transition-all duration-300">
                            ✨ Commencer Maintenant
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-center mb-12">Formations <span className="text-cyber-blue">Ultra-Performantes</span></h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
                 <div className="text-center mt-12">
                    <Link to="/courses" className="px-8 py-3 font-semibold text-cyber-blue bg-slate-800/50 border-2 border-cyber-blue rounded-lg hover:bg-cyber-blue hover:text-slate-950 transition-all duration-300">
                        👁️ Voir Toutes les Formations
                    </Link>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-slate-900/50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-center mb-12">Témoignages de nos <span className="text-cyber-blue">Champions</span></h2>
                    <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                        {TESTIMONIALS_DATA.map((testimonial, index) => (
                            <TestimonialCard key={index} testimonial={testimonial} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-slate-800/50 border border-cyber-blue/30 rounded-lg p-6 flex flex-col h-full transform hover:-translate-y-2 transition-transform duration-300 shadow-lg shadow-cyber-blue/20 hover:shadow-cyber-blue/30">
        <div className="flex items-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyber-blue to-electric-purple flex items-center justify-center text-3xl mr-4">{testimonial.avatar}</div>
            <div>
                <h3 className="font-bold text-lg">{testimonial.name}</h3>
                <p className="text-sm text-gray-400">{testimonial.country} - {testimonial.course}</p>
            </div>
        </div>
        <p className="text-gray-300 flex-grow">"{testimonial.text}"</p>
        <div className="mt-4 pt-4 border-t border-cyber-blue/20">
            <p className="text-neon-green font-semibold">💰 Résultat: {testimonial.revenue}</p>
        </div>
    </div>
);


export default HomePage;