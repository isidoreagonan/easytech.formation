
import React, { useState, useMemo } from 'react';
import { COURSES_DATA } from '../constants';
import CourseCard from '../components/CourseCard';

type Category = 'all' | 'design' | 'video' | 'ai' | 'packages';

const CoursesPage: React.FC = () => {
    const [filter, setFilter] = useState<Category>('all');
    const [searchTerm, setSearchTerm] = useState('');

    const courses = Object.values(COURSES_DATA);

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesCategory = filter === 'all' || course.category === filter;
            const matchesSearch = searchTerm === '' ||
                course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [courses, filter, searchTerm]);

    const FilterButton: React.FC<{ category: Category, label: string, icon: string }> = ({ category, label, icon }) => (
        <button
            onClick={() => setFilter(category)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border-2 ${
                filter === category
                    ? 'bg-cyber-blue text-slate-950 border-cyber-blue shadow-lg shadow-cyber-blue/30'
                    : 'bg-slate-800/50 border-slate-700 text-gray-300 hover:border-cyber-blue hover:text-white'
            }`}
        >
            <span>{icon}</span>
            <span>{label}</span>
        </button>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-electric-purple">
                    Formations Ultra-Avancées
                </h1>
                <p className="mt-4 text-lg text-gray-300">
                    Découvrez nos programmes révolutionnaires avec IA intégrée.
                </p>
            </div>

            <div className="mb-8 p-4 bg-slate-800/50 rounded-lg border border-cyber-blue/20 space-y-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Rechercher une formation..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 pl-10 text-white focus:ring-2 focus:ring-cyber-blue focus:border-cyber-blue"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">🔍</span>
                    </div>
                </div>
                <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                    <FilterButton category="all" label="Toutes" icon="⚡" />
                    <FilterButton category="design" label="Design" icon="🎨" />
                    <FilterButton category="video" label="Vidéo" icon="🎬" />
                    <FilterButton category="ai" label="IA" icon="🤖" />
                    <FilterButton category="packages" label="Packs VIP" icon="💎" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.length > 0 ? (
                    filteredCourses.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))
                ) : (
                    <p className="text-center text-gray-400 col-span-full">Aucune formation ne correspond à vos critères.</p>
                )}
            </div>
        </div>
    );
};

export default CoursesPage;
