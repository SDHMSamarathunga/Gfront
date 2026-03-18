import React, { useState, useEffect } from 'react';

const WelcomeModal = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const isFirstVisit = !sessionStorage.getItem('welcomeShown');
        if (isFirstVisit) {
            // Small delay for the dramatic entrance
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 800);
            return () => clearTimeout(timer);
        }
    }, []);

    const closeWelcome = () => {
        setIsVisible(false);
        sessionStorage.setItem('welcomeShown', 'true');
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-black/40 backdrop-blur-md animate-fade-in overflow-hidden">

            {/* Small Popup Container */}
            <div className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden rounded-sm group">

                {/* Background image constrained within the popup */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/cf.jpg"
                        alt="Gym Welcome"
                        className="w-full h-full object-cover opacity-30 group-hover:scale-110 transition-transform duration-[4s]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black/60"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-12 text-center">
                    <img src="/lg.png" alt="Logo" className="h-16 mx-auto mb-6 object-contain drop-shadow-[0_0_15px_rgba(202,161,27,0.3)]" />
                    <div className="w-16 h-1 bg-[#caa11b] mx-auto mb-8 transform -skew-x-12"></div>

                    <span className="text-[#caa11b] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">
                        PORTAL ACCESS GRANTED
                    </span>

                    <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-6 leading-none">
                        WELCOME TO <br />
                        <span className="text-[#caa11b]">FITNESS SPORT CENTER</span>
                    </h2>

                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] leading-loose mb-10 max-w-sm mx-auto">
                        YOU ARE NOW CONNECTED TO THE ELITE PERFORMANCE NETWORK. PREPARE TO EVOLVE.
                    </p>

                    <button
                        onClick={closeWelcome}
                        className="w-full py-5 bg-[#caa11b] text-black text-xs font-black uppercase tracking-[0.3em] hover:shadow-[0_0_30px_rgba(202,161,27,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                    >
                        ENTER THE GYM
                    </button>
                </div>

                {/* Subtle corner decoration */}
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM11 16.5l-4.5-4.5 1.41-1.41L11 13.67l7.09-7.09L19.5 8 11 16.5z" /></svg>
                </div>
            </div>

        </div>
    );
};

export default WelcomeModal;
