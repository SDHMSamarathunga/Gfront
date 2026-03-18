import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Memberships = () => {
    const navigate = useNavigate();
    const [activeMembership, setActiveMembership] = useState(null);
    const [showBlockModal, setShowBlockModal] = useState(false);
    const [blockInfo, setBlockInfo] = useState(null);

    // Card order: Basic (left) | Premium (centre, taller) | Elite (right)
    const plans = [
        {
            name: "Basic",
            price: "2500",
            features: ["Free training", "Single Gym access", "Standard equipment", "No trainer support"],
            center: false,
        },
        {
            name: "Premium",
            price: "6000",
            features: ["Personal trainer", "All Gyms access", "Premium equipment", "Guided programs"],
            center: true,
        },
        {
            name: "Elite",
            price: "3500",
            features: ["All access", "24/7 Training", "Elite equipment", "Personal nutritionist"],
            center: false,
        },
    ];

    // ── Load active membership ──────────────────────────────────────────────
    useEffect(() => {
        const loadMembership = async () => {
            const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
            if (!isAuthenticated) return;

            // Check localStorage first (fast)
            const stored = JSON.parse(localStorage.getItem('membership') || 'null');
            if (stored && stored.planName && stored.expiryDate) {
                const expiry = new Date(stored.expiryDate);
                if (expiry > new Date()) {
                    setActiveMembership({
                        planName: stored.planName,
                        startDate: stored.startDate || null,
                        expiryDate: expiry
                    });
                    return;
                }
            }

            // Fallback: ask backend
            try {
                const user = JSON.parse(localStorage.getItem('user') || 'null');
                if (!user) return;
                const userId = user.id || user._id;
                const res = await fetch(`http://localhost:5000/api/memberships/${userId}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data?.expiryDate) {
                        const expiry = new Date(data.expiryDate);
                        if (expiry > new Date()) {
                            setActiveMembership({
                                planName: data.planName,
                                startDate: data.startDate,
                                expiryDate: expiry
                            });
                            // sync to localStorage
                            localStorage.setItem('membership', JSON.stringify({
                                planName: data.planName,
                                amount: data.amount,
                                status: 'active',
                                startDate: data.startDate,
                                expiryDate: data.expiryDate
                            }));
                        }
                    }
                }
            } catch (_) { }
        };

        loadMembership();
    }, []);

    // ── Button handler ──────────────────────────────────────────────────────
    const handleGetStarted = (plan) => {
        const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        if (!isAuthenticated) {
            window.dispatchEvent(new Event('openJoinModal'));
            return;
        }
        // Locked plans are pointer-events:none so this shouldn't fire, but safety check:
        if (activeMembership && activeMembership.planName?.toLowerCase() !== plan.name.toLowerCase()) {
            setBlockInfo({
                activePlan: activeMembership.planName,
                expiryDate: activeMembership.expiryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
            });
            setShowBlockModal(true);
            return;
        }
        navigate('/payment', { state: { plan: { title: plan.name, price: plan.price } } });
    };

    // ── Status helpers ──────────────────────────────────────────────────────
    const isCurrent = (name) =>
        !!activeMembership && activeMembership.planName?.toLowerCase() === name.toLowerCase();

    const isLocked = (name) =>
        !!activeMembership && activeMembership.planName?.toLowerCase() !== name.toLowerCase();

    const fmt = (d) => d
        ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : null;

    return (
        <section id="memberships" className="py-24 bg-black relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#caa11b10] blur-[150px] -z-10 rounded-full select-none" />

            <div className="container mx-auto px-6 text-center">
                <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-xs">Join Us</span>
                <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white mt-2 mb-16">
                    SELECT YOUR <span className="text-[#caa11b]">PLAN</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                    {plans.map((plan) => {
                        const current = isCurrent(plan.name);
                        const locked = isLocked(plan.name);

                        return (
                            <div
                                key={plan.name}
                                style={locked ? { filter: 'grayscale(80%)', opacity: 0.35 } : {}}
                                className={`p-1 w-full transition-all duration-300 border-2 relative overflow-hidden select-none
                                    ${locked ? 'border-white/5 cursor-not-allowed pointer-events-none'
                                        : current ? 'border-[#caa11b] shadow-[0_0_50px_rgba(202,161,27,0.25)] scale-105'
                                            : plan.center ? 'border-white/10 hover:border-[#caa11b] hover:scale-105 group md:scale-110'
                                                : 'border-white/10 hover:border-[#caa11b] hover:scale-105 group'
                                    }`}
                            >
                                {/* Hard lock overlay so nothing is clickable */}
                                {locked && (
                                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60">
                                        <span className="text-5xl mb-2">🔒</span>
                                        <span className="text-white/50 font-black uppercase tracking-[0.3em] text-[9px]">Unavailable</span>
                                        <span className="text-white/30 font-bold uppercase tracking-widest text-[8px] mt-1">Plan Active</span>
                                    </div>
                                )}

                                <div className="bg-[#0a0a0a] p-10 h-full flex flex-col items-center relative">

                                    {/* Current Plan banner */}
                                    {current && (
                                        <div className="absolute top-0 left-0 right-0 bg-[#caa11b] text-black font-black uppercase tracking-widest text-[10px] py-2 text-center z-10">
                                            ✓ Your Active Plan
                                        </div>
                                    )}

                                    {/* Best Seller badge — only on Premium when idle */}
                                    {plan.center && !current && !locked && (
                                        <div className="absolute top-0 right-0 bg-[#caa11b] text-black font-black uppercase tracking-widest text-[10px] px-4 py-1.5 rotate-45 transform translate-x-10 translate-y-4 z-10">
                                            Best Seller
                                        </div>
                                    )}

                                    {/* Plan name */}
                                    <h3 className={`text-xl font-black uppercase italic tracking-widest mb-4
                                        ${current ? 'text-[#caa11b] mt-7' : 'text-white/50 mt-0'}`}>
                                        {plan.name}
                                    </h3>

                                    {/* Price */}
                                    <div className="flex items-baseline gap-1 mb-8">
                                        <span className="text-2xl font-black text-white">LKR</span>
                                        <span className={`text-7xl font-black italic tracking-tighter transition-colors duration-300
                                            ${current || plan.center ? 'text-[#caa11b]' : 'text-white group-hover:text-[#caa11b]'}`}>
                                            {plan.price}
                                        </span>
                                        <span className="text-gray-500 font-bold uppercase tracking-widest text-sm">/mo</span>
                                    </div>

                                    {/* Features */}
                                    <ul className="flex flex-col gap-4 text-center mb-8 text-gray-400 font-bold text-sm uppercase tracking-wide">
                                        {plan.features.map(f => <li key={f}>{f}</li>)}
                                    </ul>

                                    {/* Dates (current plan only) */}
                                    {current && activeMembership && (
                                        <div className="mb-6 space-y-1 text-center">
                                            {fmt(activeMembership.startDate) && (
                                                <p className="text-gray-600 font-bold uppercase tracking-widest text-[9px]">
                                                    Started: <span className="text-gray-300">{fmt(activeMembership.startDate)}</span>
                                                </p>
                                            )}
                                            <p className="text-gray-600 font-bold uppercase tracking-widest text-[9px]">
                                                Expires: <span className="text-[#caa11b]">{fmt(activeMembership.expiryDate)}</span>
                                            </p>
                                        </div>
                                    )}

                                    {/* CTA */}
                                    <button
                                        disabled={locked || current}
                                        onClick={() => handleGetStarted(plan)}
                                        className={`w-full py-4 text-sm font-black uppercase tracking-[0.2em] transition-all duration-300 -skew-x-12
                                            ${current ? 'bg-[#caa11b] text-black cursor-default shadow-[0_0_20px_rgba(202,161,27,0.3)]'
                                                : locked ? 'border border-white/10 text-white/20 cursor-not-allowed'
                                                    : plan.center ? 'bg-[#caa11b] text-black hover:shadow-[0_0_30px_rgba(202,161,27,0.4)] cursor-pointer'
                                                        : 'border border-white/20 text-white hover:bg-white hover:text-black cursor-pointer'}`}
                                    >
                                        {current ? '✓ ACTIVE' : locked ? '🔒 LOCKED' : 'Get Started'}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── Block Modal ─────────────────────────────────────────────── */}
            {showBlockModal && blockInfo && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl"
                    onClick={() => setShowBlockModal(false)}
                >
                    <div
                        className="relative w-full max-w-sm bg-[#0a0a0a] border border-yellow-500/40 p-10 text-center shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <span className="text-5xl block mb-4">⏳</span>
                        <h3 className="text-2xl font-black italic uppercase text-white mb-3 tracking-tight">
                            PLAN <span className="text-yellow-400">ACTIVE</span>
                        </h3>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-2">You already have an active</p>
                        <p className="text-[#caa11b] font-black uppercase tracking-widest text-xl mb-4">{blockInfo.activePlan} Plan</p>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-8">
                            Expires: <span className="text-[#caa11b]">{blockInfo.expiryDate}</span>
                        </p>
                        <p className="text-gray-600 font-bold uppercase tracking-widest text-[9px] mb-8">
                            Purchase a new plan after your current one expires.
                        </p>
                        <button
                            onClick={() => setShowBlockModal(false)}
                            className="w-full py-4 bg-[#caa11b] text-black font-black uppercase tracking-widest text-[10px] hover:shadow-[0_0_20px_rgba(202,161,27,0.3)] transition-all"
                        >
                            Got It
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Memberships;
