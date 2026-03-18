import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const AlightShedule = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const requestedProgram = location.state?.program || 'Bodybuilding';

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Get user membership plan from localStorage
    const storedMembership = JSON.parse(localStorage.getItem('membership') || 'null');
    const planName = storedMembership?.planName?.toLowerCase() || '';

    // Plan-based access rules
    const planAccess = {
        'basic': ['Bodybuilding'],
        'elite': ['Bodybuilding', 'Strength Training'],
        'premium': ['Bodybuilding', 'Boxing Elite', 'Yoga Expert', 'Strength Training'],
    };

    // Determine which programs the user can access
    const accessiblePrograms = planAccess[planName] || planAccess['basic'];

    // If the requested program is not accessible, fall back to Bodybuilding
    const selectedProgram = accessiblePrograms.includes(requestedProgram)
        ? requestedProgram
        : 'Bodybuilding';

    const schedules = {
        'Bodybuilding': [
            { day: 'Monday', activity: 'Chest & Triceps Focus', time: '06:00 AM - 08:30 AM' },
            { day: 'Tuesday', activity: 'Back & Biceps Hypertrophy', time: '04:00 PM - 06:30 PM' },
            { day: 'Wednesday', activity: 'Leg Day (Quadriceps Focus)', time: '07:00 AM - 09:30 AM' },
            { day: 'Thursday', activity: 'Recovery & Mobility Session', time: 'ALL DAY' },
            { day: 'Friday', activity: 'Shoulders & Traps Isolation', time: '05:00 PM - 07:30 PM' },
            { day: 'Saturday', activity: 'Leg Day (Hamstring/Glute)', time: '08:00 AM - 10:30 AM' },
        ],
        'Boxing Elite': [
            { day: 'Monday', activity: 'Stance & Footwork Drills', time: '05:00 AM - 07:00 AM' },
            { day: 'Tuesday', activity: 'Heavy Bag Power Output', time: '06:00 PM - 08:00 PM' },
            { day: 'Wednesday', activity: 'Technical Sparring (Light)', time: '05:30 AM - 07:30 AM' },
            { day: 'Thursday', activity: 'Speed Bag & Reflex Work', time: '06:00 PM - 07:30 PM' },
            { day: 'Friday', activity: 'Conditioning & Ground Control', time: '05:00 AM - 07:00 AM' },
            { day: 'Saturday', activity: 'Full Combat Simulations', time: '09:00 AM - 11:30 AM' },
        ],
        'Yoga Expert': [
            { day: 'Monday', activity: 'Vinyasa Flow (Mobility)', time: '06:00 AM - 07:30 AM' },
            { day: 'Tuesday', activity: 'Hatha Yoga (Balance)', time: '05:00 PM - 06:30 PM' },
            { day: 'Wednesday', activity: 'Yin Yoga (Deep Tissue)', time: '06:00 AM - 07:30 AM' },
            { day: 'Thursday', activity: 'Ashtanga Yoga (Strength)', time: '05:30 PM - 07:00 PM' },
            { day: 'Friday', activity: 'Breathwork & Meditation', time: '06:00 AM - 07:00 AM' },
            { day: 'Saturday', activity: 'Full Body Alignment Flow', time: '08:00 AM - 09:30 AM' },
        ],
        'Strength Training': [
            { day: 'Monday', activity: 'Squat Mastery (Max Load)', time: '05:00 AM - 07:30 AM' },
            { day: 'Tuesday', activity: 'Bench Press (Technical)', time: '04:30 PM - 07:00 PM' },
            { day: 'Wednesday', activity: 'Deadlift (Absolute Power)', time: '06:00 AM - 08:30 AM' },
            { day: 'Thursday', activity: 'Nervous System Recovery', time: 'ALL DAY' },
            { day: 'Friday', activity: 'Accessory Power Movements', time: '05:00 PM - 07:30 PM' },
            { day: 'Saturday', activity: 'Event Training (Strongman)', time: '09:00 AM - 12:00 PM' },
        ]
    };

    const allPrograms = Object.keys(schedules);

    const planLabelMap = {
        'basic': 'BASIC',
        'elite': 'ELITE',
        'premium': 'PREMIUM',
    };

    const upgradeTierMap = {
        'basic': 'Upgrade to ELITE or PREMIUM to unlock more programs.',
        'elite': 'Upgrade to PREMIUM to unlock all 4 programs.',
        'premium': null,
    };

    return (
        <div className="min-h-screen pt-32 pb-20 bg-black text-white px-6">
            <div className="container mx-auto max-w-5xl">
                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-8">
                    <div>
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.5em] text-xs mb-4 block underline">Performance Protocol</span>
                        <h1 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white">
                            ENLISTMENT <span className="text-[#caa11b]">SCHEDULE</span>
                        </h1>
                    </div>
                    {/* Current Plan badge */}
                    {planName && (
                        <div className={`px-6 py-3 border-2 font-black uppercase tracking-widest text-xs self-start ${planName === 'premium' ? 'border-[#ffd700] text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.2)]' : planName === 'elite' ? 'border-blue-400 text-blue-400' : 'border-white/20 text-white/50'}`}>
                            {planLabelMap[planName] || planName.toUpperCase()} TIER
                        </div>
                    )}
                </div>

                {/* UPGRADE NOTICE */}
                {upgradeTierMap[planName] && (
                    <div className="mb-10 p-5 border border-white/10 bg-white/5 flex items-center gap-4">
                        <span className="text-2xl">🔒</span>
                        <div>
                            <p className="text-white font-black uppercase tracking-widest text-xs">{upgradeTierMap[planName]}</p>
                            <button onClick={() => navigate('/#memberships')} className="text-[#caa11b] font-bold text-[10px] uppercase tracking-widest mt-1 hover:underline">View Plans →</button>
                        </div>
                    </div>
                )}

                {/* TABS */}
                <div className="flex flex-wrap gap-4 mb-12">
                    {allPrograms.map((program) => {
                        const isLocked = !accessiblePrograms.includes(program);
                        const isActive = selectedProgram === program;
                        return (
                            <button
                                key={program}
                                disabled={isLocked}
                                onClick={() => !isLocked && navigate('/schedule', { state: { program } })}
                                className={`px-8 py-3 font-black uppercase tracking-widest text-[10px] border-2 transition-all relative ${isLocked
                                        ? 'border-white/5 text-white/20 cursor-not-allowed'
                                        : isActive
                                            ? 'bg-[#caa11b] border-[#caa11b] text-black shadow-[0_0_30px_rgba(202,161,27,0.4)]'
                                            : 'bg-transparent border-white/10 text-white/50 hover:border-[#caa11b]/50 hover:text-white'
                                    }`}
                            >
                                {isLocked && <span className="mr-2">🔒</span>}
                                {program}
                            </button>
                        );
                    })}
                </div>

                {/* SCHEDULE TABLE */}
                <div className="bg-[#0a0a0a] border border-white/5 overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-1 divide-y divide-white/5">
                        {schedules[selectedProgram]?.map((session, index) => (
                            <div key={index} className="group hover:bg-[#caa11b]/5 transition-colors p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                                {/* Side accent */}
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#caa11b] opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="flex items-center gap-8">
                                    <span className="text-4xl font-black italic text-white/5 group-hover:text-[#caa11b]/20 transition-colors uppercase select-none w-16">
                                        0{index + 1}
                                    </span>
                                    <div>
                                        <h3 className="text-[#caa11b] font-black uppercase tracking-widest text-[10px] mb-1">{session.day}</h3>
                                        <p className="text-xl font-bold uppercase italic tracking-tight group-hover:text-white transition-colors">{session.activity}</p>
                                    </div>
                                </div>

                                <div className="md:text-right">
                                    <span className="text-gray-500 font-black uppercase tracking-[0.2em] text-[10px] block mb-1">Time Sync</span>
                                    <span className="text-white font-black italic tracking-widest text-lg">{session.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="px-12 py-5 border-2 border-[#caa11b] text-[#caa11b] font-black uppercase tracking-[0.3em] text-xs hover:bg-[#caa11b] hover:text-black transition-all shadow-[0_0_50px_rgba(202,161,27,0.1)]"
                    >
                        Back to Core Ops
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlightShedule;
