import React from 'react';
import { Link } from 'react-router-dom';

const Programs = () => {
    const programs = [
        {
            title: 'Bodybuilding',
            desc: 'High-intensity strength training to build maximum muscle mass and definition.',
            icon: '💪',
            path: '/bodybuilding'
        },
        {
            title: 'Boxing Elite',
            desc: 'High-octane combat training to sharpen your reflexes and explosive power.',
            icon: '🥊',
            path: '/crossfit'
        },
        {
            title: 'Yoga Expert',
            desc: 'Master the art of zen and flexibility with elite mobility and breath control.',
            icon: '🧘‍♀️',
            path: '/cardio-elite'
        },
        {
            title: 'Strength Training',
            desc: 'Focus on absolute power and structural integrity with expert guidance.',
            icon: '🏋️‍♂️',
            path: '/powerlifting'
        },
    ];

    return (
        <section id="programs" className="py-24 bg-[#050505]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-xs">Our Expertise</span>
                        <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white mt-2">
                            ELITE <span className="text-[#caa11b]">PROGRAMS</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-gray-400 font-medium leading-relaxed">
                        Choose a path that matches your ambition. Our programs are designed by world-class athletes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {programs.map((program, index) => (
                        <div
                            key={program.title}
                            className="group relative p-8 bg-[#0a0a0a] border border-white/5 hover:border-[#caa11b]/30 transition-all duration-500 overflow-hidden"
                        >
                            {/* Background Number */}
                            <span className="absolute top-4 right-4 text-7xl font-black text-white/5 italic select-none group-hover:text-[#caa11b]/10 transition-colors duration-500">
                                0{index + 1}
                            </span>

                            <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500 origin-left">
                                {program.icon}
                            </div>

                            <h3 className="text-2xl font-black italic uppercase tracking-tight text-white mb-4 group-hover:text-[#caa11b] transition-colors duration-300">
                                {program.title}
                            </h3>

                            <p className="text-gray-500 text-sm leading-relaxed mb-8 group-hover:text-gray-300 transition-colors duration-300">
                                {program.desc}
                            </p>

                            <Link
                                to={program.path}
                                className="inline-flex items-center text-xs font-black uppercase tracking-widest text-white group-hover:text-[#caa11b] transition-all duration-300 no-underline"
                            >
                                Read More
                                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>

                            {/* Decorative line */}
                            <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#caa11b] transition-all duration-500 group-hover:w-full"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
