import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { plan } = location.state || {};
    const [loading, setLoading] = useState(false);
    const [showBlocked, setShowBlocked] = useState(false);
    const [blockedMsg, setBlockedMsg] = useState('');
    const [cardData, setCardData] = useState({
        number: '',
        expiry: '',
        cvv: '',
        name: ''
    });

    if (!plan) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center">
                <p className="text-[#caa11b] font-black uppercase tracking-widest animate-pulse">Initializing Portal Data...</p>
                {setTimeout(() => navigate('/'), 2000)}
            </div>
        );
    }

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        const user = JSON.parse(localStorage.getItem('user'));

        try {
            // Simulated payment delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            const response = await fetch('http://localhost:5000/api/memberships/activate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id || user._id,
                    planName: plan.title,
                    amount: plan.price
                })
            });

            if (response.ok) {
                // Save membership to localStorage for plan-based access control
                const expiryDate = new Date();
                expiryDate.setMonth(expiryDate.getMonth() + 1);
                localStorage.setItem('membership', JSON.stringify({
                    planName: plan.title,
                    amount: plan.price,
                    status: 'active',
                    expiryDate: expiryDate.toISOString()
                }));
                navigate('/profile?payment=success');
            } else {
                const errData = await response.json();
                setBlockedMsg(errData.message || 'Transaction Aborted. Try again.');
                setShowBlocked(true);
            }
        } catch (err) {
            console.error(err);
            alert('Payment Processor Sync Error.');
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = "w-full bg-black border border-white/10 px-6 py-4 text-xs font-bold text-white uppercase tracking-widest focus:outline-none focus:border-[#caa11b] transition-all placeholder:text-gray-800";
    const labelClasses = "text-gray-500 font-black uppercase tracking-widest text-[9px] ml-1 mb-1 block";

    return (
        <>
            <div className="min-h-screen pt-32 pb-20 bg-black flex items-center justify-center px-6">
                <div className="absolute inset-0 z-0">
                    <img src="/bg.avif" className="w-full h-full object-cover opacity-20 filter grayscale blur-[2px]" alt="BG" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
                </div>

                <div className="w-full max-w-4xl bg-[#0a0a0a] border border-white/5 relative z-10 shadow-2xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
                    {/* PLAN SUMMARY */}
                    <div className="p-12 bg-[#050505] border-r border-white/5 flex flex-col justify-center text-center lg:text-left">
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">Selected Tier</span>
                        <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white mb-2 leading-none">{plan.title} <span className="text-[#caa11b]">PLAN</span></h2>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mb-12">Performance Enlistment Active</p>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-white/5 pb-4">
                                <span className="text-gray-600 font-black uppercase text-[11px]">Monthly Base</span>
                                <span className="text-white font-black italic text-2xl tracking-tighter">LKR {plan.price}.00</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/5 pb-4">
                                <span className="text-gray-600 font-black uppercase text-[11px]">Sync Fee</span>
                                <span className="text-[#caa11b] font-black italic text-xl tracking-tighter">LKR 0.00</span>
                            </div>
                            <div className="flex justify-between items-end pt-4">
                                <span className="text-white font-black uppercase text-xs tracking-widest">Total Investment</span>
                                <span className="text-[#caa11b] font-black italic text-4xl tracking-tighter drop-shadow-[0_0_15px_rgba(202,161,27,0.3)]">LKR {plan.price}.00</span>
                            </div>
                        </div>
                    </div>

                    {/* PAYMENT FORM */}
                    <form onSubmit={handlePayment} className="p-12 space-y-8 bg-[#0a0a0a]">
                        <div className="text-center lg:text-left">
                            <span className="text-white/30 font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Payment Vault</span>
                            <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">CARD <span className="text-[#caa11b]">DETAILS</span></h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className={labelClasses}>Cardholder Name</label>
                                <input required type="text" className={inputClasses} placeholder="AS PRINTED ON CARD" onChange={(e) => setCardData({ ...cardData, name: e.target.value })} />
                            </div>
                            <div>
                                <label className={labelClasses}>Card Number</label>
                                <input required type="text" maxLength="19" className={inputClasses} placeholder="XXXX XXXX XXXX XXXX" onChange={(e) => setCardData({ ...cardData, number: e.target.value })} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelClasses}>Expiry Date</label>
                                    <input required type="text" maxLength="5" className={inputClasses} placeholder="MM/YY" onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Secure CVV</label>
                                    <input required type="password" maxLength="3" className={inputClasses} placeholder="XXX" onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/5 space-y-4">
                            <button
                                disabled={loading}
                                type="submit"
                                className={`w-full py-6 bg-[#caa11b] text-black font-black uppercase tracking-[0.3em] text-sm hover:shadow-[0_0_50px_rgba(202,161,27,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 ${loading ? 'opacity-50 grayscale' : ''}`}
                            >
                                {loading ? 'SYNCHRONIZING...' : 'AUTHORIZE ENLISTMENT'}
                            </button>
                            <button type="button" onClick={() => navigate('/')} className="w-full py-4 border border-white/10 text-white font-black uppercase tracking-widest text-[9px] hover:border-[#caa11b] hover:text-[#caa11b] transition-all">
                                ABORT TRANSACTION
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* EXISTING PLAN BLOCK MODAL */}
            {showBlocked && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl" onClick={() => setShowBlocked(false)}>
                    <div className="relative w-full max-w-sm bg-[#0a0a0a] border border-yellow-500/40 p-10 text-center shadow-2xl" onClick={e => e.stopPropagation()}>
                        <span className="text-5xl block mb-4">⏳</span>
                        <h3 className="text-2xl font-black italic uppercase text-white mb-4 tracking-tight">PLAN ALREADY <span className="text-yellow-400">ACTIVE</span></h3>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8 leading-relaxed">{blockedMsg}</p>
                        <div className="flex flex-col gap-3">
                            <button onClick={() => navigate('/profile')} className="w-full py-4 bg-[#caa11b] text-black font-black uppercase tracking-widest text-[10px] hover:shadow-[0_0_20px_rgba(202,161,27,0.3)] transition-all">View My Plan</button>
                            <button onClick={() => setShowBlocked(false)} className="w-full py-3 border border-white/10 text-white/50 font-black uppercase tracking-widest text-[10px] hover:border-white/30 transition-all">Dismiss</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Payment;
