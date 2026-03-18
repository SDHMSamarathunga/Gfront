import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [membership, setMembership] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);

            // Fetch membership
            const userId = userData.id || userData._id;
            fetch(`http://localhost:5000/api/memberships/${userId}`)
                .then(res => res.json())
                .then(data => {
                    if (!data.message) setMembership(data);
                })
                .catch(err => console.error('Membership fetch error:', err));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        localStorage.removeItem('membership'); // <--- Clear specifically
        window.dispatchEvent(new Event('authChange'));
        navigate('/');
    };

    if (!user) return null;

    const isPaymentSuccess = new URLSearchParams(window.location.search).get('payment') === 'success';

    return (
        <div className="min-h-screen pt-32 pb-12 bg-black flex items-center justify-center px-6">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <img src="/bg.avif" className="w-full h-full object-cover opacity-30 transform scale-105" alt="BG" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black"></div>
            </div>

            <div className="w-full max-w-4xl bg-[#0a0a0a] border border-white/5 p-10 md:p-20 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 shadow-2xl">
                {/* Premium Diagonal Ribbon */}
                {membership?.planName?.toLowerCase() === 'premium' && (
                    <div className="absolute top-0 left-0 overflow-hidden w-32 h-32 z-50 pointer-events-none">
                        <div className="absolute top-5 -left-10 w-44 bg-gradient-to-r from-[#ffd700] via-[#ffd700] to-[#b8860b] text-black font-black uppercase tracking-[0.2em] text-[10px] py-1.5 -rotate-45 text-center shadow-[0_0_30px_rgba(255,215,0,0.3)] border-b border-white/20">
                            PREMIUM
                        </div>
                    </div>
                )}
                {isPaymentSuccess && (
                    <div className="absolute inset-0 bg-[#caa11b]/10 backdrop-blur-sm z-[100] flex flex-col items-center justify-center animate-fadeOut">
                        <div className="text-center bg-black border border-[#caa11b] p-10 transform scale-110 shadow-[0_0_100px_rgba(202,161,27,0.2)]">
                            <span className="text-6xl mb-4 block">🏆</span>
                            <h3 className="text-3xl font-black italic uppercase text-white mb-2">ENLISTMENT COMPLETE</h3>
                            <p className="text-[#caa11b] font-bold uppercase tracking-widest text-[10px]">Your performance tier is now ACTIVE</p>
                            <button onClick={() => navigate('/profile', { replace: true })} className="mt-8 px-6 py-2 bg-[#caa11b] text-black font-black uppercase text-[10px] tracking-widest">CONTINUE</button>
                        </div>
                    </div>
                )}

                <button
                    onClick={() => navigate('/')}
                    className="absolute top-6 right-6 text-white/30 hover:text-[#caa11b] transition-colors"
                >
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <div className="flex flex-col items-center">
                    <div className="w-40 h-40 bg-[#caa11b] rounded-full flex items-center justify-center mb-6 border-4 border-white/5 relative group cursor-pointer">
                        <span className="text-6xl font-black italic text-black uppercase">{user.fullName?.split(' ').map(n => n[0]).join('') || 'U'}</span>
                        <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-[8px] font-black uppercase text-white tracking-widest leading-none">Edit Photo</span>
                        </div>
                    </div>
                    <h2 className="text-3xl font-black italic uppercase text-white text-center leading-none">{user.fullName}</h2>
                    <p className="text-[#caa11b] font-black uppercase tracking-[0.2em] text-[10px] mt-2">{membership ? `${membership.planName} MEMBER` : 'PENDING ENLISTMENT'}</p>
                </div>

                <div className="md:col-span-2 space-y-8">
                    <div className="grid grid-cols-2 gap-8 text-center md:text-left border-b border-white/5 pb-8">
                        <div>
                            <span className="text-gray-500 font-black uppercase tracking-widest text-[8px] block mb-1">Tier Expiry</span>
                            <span className="text-white font-bold text-sm tracking-widest">
                                {membership ? new Date(membership.expiryDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase() : 'NO ACTIVE TIER'}
                            </span>
                        </div>
                        <div>
                            <span className="text-gray-500 font-black uppercase tracking-widest text-[8px] block mb-1">Status</span>
                            <span className="text-[#caa11b] font-bold text-sm tracking-widest uppercase">
                                {membership?.status || 'ACTIVE'}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div onClick={() => navigate('/workouts')} className="flex justify-between items-center bg-white/5 p-4 border border-white/5 hover:border-[#caa11b]/20 transition-all cursor-pointer group">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-[#caa11b] text-black">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <span className="text-white font-black uppercase tracking-widest text-xs">Workouts History</span>
                            </div>
                            <svg className="w-5 h-5 text-gray-500 group-hover:text-[#caa11b] transition-colors" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-4 border border-white/5 hover:border-[#caa11b]/20 transition-all cursor-pointer group">
                            <div className="flex items-center space-x-4">
                                <div className="p-2 bg-white text-black">
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12c1.104 0 2-.896 2-2V7c0-1.104-.896-2-2-2H6c-1.104 0-2 .896-2 2v12c0 1.104.896 2 2 2zM8 5V3m8 2V3" /></svg>
                                </div>
                                <span className="text-white font-black uppercase tracking-widest text-xs">Tier: {membership ? membership.planName : 'None'}</span>
                            </div>
                            <span className="text-[#caa11b] font-black uppercase text-[10px]">{membership ? `LKR ${membership.amount}` : ''}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full py-4 border border-red-500/50 text-red-500 font-black uppercase tracking-widest text-[10px] hover:bg-red-500 hover:text-black transition-all"
                    >
                        Destroy Session (Logout)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
