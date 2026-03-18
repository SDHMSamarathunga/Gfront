import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        gender: '',
        age: '',
        weight: '',
        height: '',
        goal: '',
        experience: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/users/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: formData.name,
                    email: formData.email,
                    password: formData.password,
                    gender: formData.gender,
                    age: Number(formData.age),
                    weight: Number(formData.weight),
                    height: Number(formData.height),
                    fitnessGoal: formData.goal,
                    experienceLevel: formData.experience
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Evolution failed to initialize');
            }

            // Success - Redirect to login with message
            localStorage.removeItem('membership');
            navigate(`/login?message=${encodeURIComponent('Evolution Core Initialized! Access the Portal now.')}`);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = "w-full bg-black border border-white/10 px-6 py-4 text-sm font-bold text-white tracking-widest focus:outline-none focus:border-[#caa11b] transition-all placeholder:text-gray-800";
    const labelClasses = "text-gray-500 font-black uppercase tracking-widest text-[9px] ml-1 mb-1 block";

    return (
        <div className="min-h-screen pt-32 pb-20 bg-black flex items-center justify-center px-6">
            <div className="absolute inset-0 z-0">
                <img src="/bg.avif" className="w-full h-full object-cover opacity-20 filter grayscale" alt="BG" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black"></div>
            </div>

            <div className="w-full max-w-6xl bg-[#0a0a0a] border border-white/5 p-8 md:p-12 relative z-10 shadow-2xl overflow-hidden rounded-sm">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#caa11b]/10 blur-[120px] -z-10"></div>

                <button
                    onClick={() => navigate('/')}
                    className="absolute top-6 right-6 text-white/30 hover:text-[#caa11b] transition-colors"
                >
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <div className="mb-12 border-l-4 border-[#caa11b] pl-6">
                    <span className="text-[#caa11b] font-black uppercase tracking-[0.5em] text-[10px] mb-2 block">Registration Core</span>
                    <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white leading-none">START THE <span className="text-[#caa11b]">EVOLUTION</span></h2>
                </div>

                <form className="space-y-12" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* COLUMN 1: ACCOUNT INFO */}
                        <div className="space-y-6">
                            <span className="text-white/40 font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#caa11b]">1</span>
                                Identity
                            </span>
                            <div className="space-y-4">
                                <div>
                                    <label className={labelClasses}>Full Name</label>
                                    <input required type="text" className={inputClasses} placeholder="NAME" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Email Portal</label>
                                    <input required type="email" className={inputClasses} placeholder="EMAIL" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Access Key</label>
                                    <input required type="password" className={inputClasses} placeholder="PASSWORD" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        {/* COLUMN 2: PHYSICAL DNA */}
                        <div className="space-y-6 border-x border-white/5 md:px-12">
                            <span className="text-white/40 font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#caa11b]">2</span>
                                Physique
                            </span>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelClasses}>Age</label>
                                    <input required type="number" className={inputClasses} placeholder="YR" onChange={(e) => setFormData({ ...formData, age: e.target.value })} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Gender</label>
                                    <select required className={inputClasses} value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                                        <option value="">SELECT</option>
                                        <option value="male">MALE</option>
                                        <option value="female">FEMALE</option>
                                    </select>
                                </div>
                                <div>
                                    <label className={labelClasses}>Weight (kg)</label>
                                    <input required type="text" className={inputClasses} placeholder="KG" onChange={(e) => setFormData({ ...formData, weight: e.target.value })} />
                                </div>
                                <div>
                                    <label className={labelClasses}>Height (cm)</label>
                                    <input required type="text" className={inputClasses} placeholder="CM" onChange={(e) => setFormData({ ...formData, height: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        {/* COLUMN 3: OBJECTIVES */}
                        <div className="space-y-6">
                            <span className="text-white/40 font-black uppercase tracking-[0.3em] text-[11px] flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#caa11b]">3</span>
                                Goals
                            </span>
                            <div className="space-y-4">
                                <div>
                                    <label className={labelClasses}>Primary Objective</label>
                                    <select required className={inputClasses} onChange={(e) => setFormData({ ...formData, goal: e.target.value })}>
                                        <option value="">SELECT GOAL</option>
                                        <option value="muscle">MUSCLE GAIN</option>
                                        <option value="weight">WEIGHT LOSS</option>
                                        <option value="strength">STRENGTH</option>
                                        <option value="endurance">ENDURANCE</option>
                                    </select>
                                </div>
                                <div>
                                    <label className={labelClasses}>Experience Level</label>
                                    <select required className={inputClasses} onChange={(e) => setFormData({ ...formData, experience: e.target.value })}>
                                        <option value="">CURRENT SKILL</option>
                                        <option value="rookie">NEWBIE</option>
                                        <option value="veteran">RELIABLE</option>
                                        <option value="elite">MASTER</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-6 border-t border-white/5">
                        <div className="text-center md:text-left">
                            {error && (
                                <p className="text-red-500 font-bold uppercase tracking-widest text-[10px] mb-2 animate-pulse">{error}</p>
                            )}
                            <p className="text-gray-600 font-bold uppercase tracking-widest text-[9px]">Already part of the elite?</p>
                            <Link to="/login" className="text-[#caa11b] text-lg font-black italic uppercase hover:underline">ACCESS PORTAL</Link>
                        </div>
                        <button disabled={loading} className={`w-full md:w-auto px-16 py-6 bg-[#caa11b] text-black font-black uppercase tracking-[0.3em] text-sm hover:shadow-[0_0_50px_rgba(202,161,27,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 ${loading ? 'opacity-50 grayscale' : ''}`}>
                            {loading ? 'INITIALIZING...' : 'INITIALIZE EVOLUTION'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
