import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CardioElite = () => {
    const navigate = useNavigate();
    const [showDenied, setShowDenied] = useState(false);

    const handleEnlist = () => {
        const membership = JSON.parse(localStorage.getItem('membership') || 'null');
        const plan = membership?.planName?.toLowerCase() || '';
        if (plan === 'premium') {
            navigate('/schedule', { state: { program: 'Yoga Expert' } });
        } else {
            setShowDenied(true);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white selection:bg-[#caa11b] selection:text-black">
            {/* HERO SECTION */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <img
                    src="/yg.jpg"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale blur-[2px]"
                    alt="Yoga Expert"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

                <div className="relative z-10 text-center px-6 mt-20">
                    <span className="text-[#caa11b] font-black uppercase tracking-[0.5em] text-xs mb-4 block">Zen & Flexibility</span>
                    <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">
                        YOGA <span className="text-[#caa11b]">EXPERT</span>
                    </h1>
                </div>
            </div>

            {/* CONTENT */}
            <div className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-3xl font-black italic uppercase mb-8 border-l-4 border-[#caa11b] pl-6">Mind-Body Unity</h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-6 font-medium">
                            Master the art of zen and flexibility with Yoga Expert at Ultra Gym. Mentored by Ashanthi Perera, this program is designed to harmonize your mind, body, and breath through elite mobility and core stability.
                        </p>
                        <p className="text-gray-400 text-lg leading-relaxed mb-8 font-medium">
                            Whether you are seeking recovery or advanced structural integrity, every session balance strength with serenity, unlocking your body's full range of motion.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                            <div className="bg-[#0a0a0a] p-8 border-l-2 border-[#caa11b]">
                                <h4 className="text-[#caa11b] font-black uppercase text-xs tracking-widest mb-2">Mentor</h4>
                                <p className="text-sm text-white font-bold italic uppercase">Ashanthi Perera</p>
                            </div>
                            <div className="bg-[#0a0a0a] p-8 border-l-2 border-[#caa11b]">
                                <h4 className="text-[#caa11b] font-black uppercase text-xs tracking-widest mb-2">Focus</h4>
                                <p className="text-sm text-white font-bold italic">Zen & Flow Flow</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="bg-[#0a0a0a] border border-white/5 p-10">
                            <h3 className="text-2xl font-black italic uppercase text-white mb-6 tracking-tight">System Synergy</h3>
                            <ul className="space-y-4">
                                {[
                                    'Elite Mobility & Flexibility',
                                    'Advanced Breath Mastery',
                                    'Structural & Core Integrity',
                                    'Recovery & Stress Management',
                                    'Yoga-Flow Performance Support'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-gray-400 font-bold uppercase tracking-widest text-[11px]">
                                        <span className="w-1.5 h-1.5 bg-[#caa11b]"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button
                            onClick={handleEnlist}
                            className="block w-full py-6 bg-[#caa11b] text-black text-center font-black uppercase tracking-[0.3em] text-sm hover:shadow-[0_0_50px_rgba(202,161,27,0.3)] transition-all transform hover:scale-[1.02]"
                        >
                            ENLIST NOW
                        </button>

                        {/* ACCESS DENIED MODAL */}
                        {showDenied && (
                            <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl" onClick={() => setShowDenied(false)}>
                                <div className="relative w-full max-w-sm bg-[#0a0a0a] border border-red-500/30 p-10 text-center shadow-2xl" onClick={e => e.stopPropagation()}>
                                    <span className="text-5xl block mb-4">🔒</span>
                                    <h3 className="text-2xl font-black italic uppercase text-white mb-3 tracking-tight">ACCESS <span className="text-red-500">DENIED</span></h3>
                                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-2">This program requires the</p>
                                    <p className="text-[#ffd700] font-black uppercase tracking-widest text-sm mb-8">PREMIUM PLAN</p>
                                    <div className="flex flex-col gap-3">
                                        <button onClick={() => { setShowDenied(false); navigate('/'); }} className="w-full py-4 bg-[#caa11b] text-black font-black uppercase tracking-widest text-[10px] hover:shadow-[0_0_20px_rgba(202,161,27,0.3)] transition-all">Get Premium Plan</button>
                                        <button onClick={() => setShowDenied(false)} className="w-full py-3 border border-white/10 text-white/50 font-black uppercase tracking-widest text-[10px] hover:border-white/30 transition-all">Dismiss</button>
                                    </div>
                                </div>
                            </div>
                        )}
                        <Link to="/" className="block text-center text-gray-600 hover:text-white transition-colors uppercase font-black text-[10px] tracking-[0.4em]">
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardioElite;
