import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState(new URLSearchParams(window.location.search).get('message') || '');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Access denied');
            }

            // Success — clear any stale membership from a previous session
            localStorage.removeItem('membership');
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify(data.user));
            window.dispatchEvent(new Event('authChange'));

            // Fetch live membership for this user (if any)
            const userId = data.user.id || data.user._id;
            try {
                const mRes = await fetch(`http://localhost:5000/api/memberships/${userId}`);
                if (mRes.ok) {
                    const mData = await mRes.json();
                    if (mData?.expiryDate && new Date(mData.expiryDate) > new Date()) {
                        localStorage.setItem('membership', JSON.stringify({
                            planName: mData.planName,
                            amount: mData.amount,
                            status: 'active',
                            startDate: mData.startDate,
                            expiryDate: mData.expiryDate
                        }));
                    }
                    // If 404 or expired → membership stays removed → all plans unlocked
                }
            } catch (_) { /* ignore if backend unavailable */ }

            navigate('/');

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-12 bg-black flex items-center justify-center px-6">
            <div className="absolute inset-0 z-0">
                <img src="/bg.avif" className="w-full h-full object-cover opacity-20 filter grayscale blur-[2px]" alt="BG" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black"></div>
            </div>

            <div className="w-full max-w-lg bg-[#0a0a0a] border border-white/5 p-12 relative z-10 shadow-2xl">
                <button
                    onClick={() => navigate('/')}
                    className="absolute top-6 right-6 text-white/30 hover:text-[#caa11b] transition-colors"
                >
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <div className="text-center mb-10">
                    <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Portal</span>
                    <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">LOGIN TO <span className="text-[#caa11b]">ACCOUNT</span></h2>
                    {successMsg && <p className="text-[#caa11b] text-[10px] font-black uppercase tracking-[0.2em] mt-4 animate-bounce">{successMsg}</p>}
                    {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mt-4 blur-[0.5px]">{error}</p>}
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                        <label className="text-gray-500 font-black uppercase tracking-widest text-[10px] ml-1">Your Email</label>
                        <input
                            required
                            type="email"
                            className="w-full bg-black border border-white/10 px-6 py-4 text-sm font-bold text-white tracking-widest focus:outline-none focus:border-[#caa11b] transition-all"
                            placeholder="EMAIL ADDRESS"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-gray-500 font-black uppercase tracking-widest text-[10px] ml-1">Secret Key</label>
                        <input
                            required
                            type="password"
                            className="w-full bg-black border border-white/10 px-6 py-4 text-sm font-bold text-white tracking-widest focus:outline-none focus:border-[#caa11b] transition-all"
                            placeholder="PASSWORD"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    <button disabled={loading} className={`w-full py-5 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_30px_rgba(202,161,27,0.4)] transition-all transform hover:scale-[1.01] active:scale-95 ${loading ? 'opacity-50 grayscale' : ''}`}>
                        {loading ? 'VERIFYING...' : 'Access Account'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">
                        Don't have an account?
                        <Link to="/signup" className="text-[#caa11b] ml-2 hover:underline">Sign up now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
