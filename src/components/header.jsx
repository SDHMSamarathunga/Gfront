import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();

    const handleStartTraining = () => {
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        if (isAuthenticated) {
            const programSection = document.getElementById('programs');
            if (programSection) {
                programSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate('/login');
        }
    };

    return (
        <section id="home" className="relative h-screen flex items-center justify-center pt-20 overflow-hidden bg-black">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/bg.avif"
                    alt="Gym Background"
                    className="w-full h-full object-cover opacity-40 brightness-[0.4] grayscale-[0.2]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
                <div className="absolute inset-0 bg-black/20"></div>
            </div>

            {/* Background Gradients/Aesthetics */}
            <div className="absolute top-0 right-0 w-[50%] h-full bg-[#caa11b08] blur-[150px] -z-10 rounded-full animate-pulse blur-3xl"></div>
            <div className="absolute bottom-0 left-[20%] w-[100px] h-[500px] bg-[#caa11b05] rotate-45 blur-[80px] -z-10"></div>

            <div className="container mx-auto px-6 text-center z-10">
                <div className="flex flex-col items-center">
                    <span className="inline-block px-4 py-1.5 border border-[#caa11b] bg-[#caa11b10] text-[#caa11b] text-xs font-black uppercase tracking-[0.25em] mb-8 transform -skew-x-12">
                        EST. 2026
                    </span>
                    <h1 className="text-6xl md:text-[10rem] font-black italic tracking-tighter uppercase leading-[0.8] mb-8 group">
                        UNLEASH <br />
                        <span className="text-[#caa11b] transition-all duration-500 hover:tracking-[0.05em] drop-shadow-[0_0_30px_rgba(202,161,27,0.3)]">THE BEAST</span>
                    </h1>
                    <p className="max-w-xl mx-auto text-gray-400 font-bold uppercase tracking-[0.2em] text-sm md:text-base leading-relaxed mb-12">
                        The premier physical culture destination. Modern training for those who refuse to settle.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        <button
                            onClick={handleStartTraining}
                            className="px-10 py-5 bg-[#caa11b] text-black text-sm font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all duration-300 transform -skew-x-12 hover:shadow-[0_0_50px_rgba(202,161,27,0.4)] cursor-pointer"
                        >
                            START TRAINING
                        </button>
                        <button
                            onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-10 py-5 border-2 border-white/20 text-white text-sm font-black uppercase tracking-[0.2em] hover:border-[#caa11b] hover:text-[#caa11b] transition-all duration-300 transform -skew-x-12 cursor-pointer"
                        >
                            EXPLORE GYM
                        </button>
                    </div>
                </div>
            </div>

            {/* Backdrop background text */}
            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10 text-[20vw] font-black italic uppercase italic text-white/5 whitespace-nowrap overflow-hidden select-none">
                PERFORMANCE
            </h2>
        </section>
    );
};

export default Header;
