import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Workouts = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [workouts, setWorkouts] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newWorkout, setNewWorkout] = useState({ type: '', count: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);
            fetchWorkouts(userData.id || userData._id);
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const fetchWorkouts = async (userId) => {
        try {
            const res = await fetch(`http://localhost:5000/api/workouts/${userId}`);
            const data = await res.json();
            if (!data.error) {
                setWorkouts(data);
            }
        } catch (err) {
            console.error('Failed to fetch workouts:', err);
        }
    };

    const handleAddWorkout = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const userId = user.id || user._id;
            const res = await fetch('http://localhost:5000/api/workouts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, ...newWorkout })
            });

            if (res.ok) {
                const addedWorkout = await res.json();
                setWorkouts([addedWorkout, ...workouts]);
                setIsAdding(false);
                setNewWorkout({ type: '', count: '' });
            }
        } catch (err) {
            console.error('Error adding workout', err);
        } finally {
            setLoading(false);
        }
    };

    const monthlyData = useMemo(() => {
        // Create an aggregation based on month and year.
        const dataObj = {};
        
        // Reverse array so chronological order applies left to right in the graph.
        [...workouts].reverse().forEach(w => {
            const d = new Date(w.date);
            const monthYear = d.toLocaleString('en-US', { month: 'short' }) + ' ' + d.getFullYear().toString().slice(-2);
            
            if (!dataObj[monthYear]) {
                dataObj[monthYear] = { name: monthYear, total: 0 };
            }
            dataObj[monthYear].total += Number(w.count);
        });

        return Object.values(dataObj);
    }, [workouts]);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#0a0a0a] border border-[#caa11b]/50 p-4 shadow-[0_0_20px_rgba(202,161,27,0.2)]">
                    <p className="text-white font-black italic uppercase tracking-widest text-[10px] mb-1">{label}</p>
                    <p className="text-[#caa11b] font-black text-2xl tracking-tighter">{payload[0].value}</p>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-[8px]">Overall Count</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="min-h-screen pt-32 pb-20 bg-black flex flex-col items-center px-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#caa11b]/10 blur-[120px] -z-10 pointer-events-none"></div>

            <div className="w-full max-w-7xl relative z-10">
                <button
                    onClick={() => navigate('/profile')}
                    className="mb-8 text-white/50 hover:text-[#caa11b] transition-colors flex items-center font-black uppercase tracking-widest text-[10px]"
                >
                    ← Back to Profile
                </button>

                <div className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
                    <div>
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Performance Tracking</span>
                        <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white">WORKOUT <span className="text-[#caa11b]">ANALYTICS</span></h2>
                    </div>
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className="w-12 h-12 bg-[#caa11b] text-black rounded-full flex items-center justify-center font-black text-2xl hover:shadow-[0_0_30px_rgba(202,161,27,0.4)] transition-all transform hover:scale-105 active:scale-95"
                    >
                        {isAdding ? '×' : '+'}
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* LEFT SIDE: Graph */}
                    <div className="lg:col-span-1 border border-white/5 bg-[#050505] p-6 shadow-2xl flex flex-col relative overflow-hidden">
                        {/* Decorative Line */}
                        <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-l from-[#caa11b] to-transparent"></div>
                        <h3 className="text-white font-black italic uppercase tracking-widest text-lg mb-8">Monthly <span className="text-[#caa11b]">Trend</span></h3>
                        
                        <div className="flex-1 w-full min-h-[300px]">
                            {monthlyData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#caa11b" stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor="#caa11b" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <XAxis 
                                            dataKey="name" 
                                            stroke="#333" 
                                            tick={{ fill: '#666', fontSize: 10, fontWeight: 'bold' }} 
                                            axisLine={false} 
                                            tickLine={false}
                                        />
                                        <YAxis 
                                            stroke="#333" 
                                            tick={{ fill: '#666', fontSize: 10, fontWeight: 'bold' }} 
                                            axisLine={false} 
                                            tickLine={false}
                                        />
                                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                        <Area 
                                            type="monotone" 
                                            dataKey="total" 
                                            stroke="#caa11b" 
                                            strokeWidth={3}
                                            fillOpacity={1} 
                                            fill="url(#colorTotal)" 
                                            activeDot={{ r: 6, fill: '#caa11b', stroke: '#000', strokeWidth: 2 }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-600 font-bold uppercase tracking-widest text-[9px] text-center px-4">
                                    Graph requires workout data
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT SIDE: Add Form + Logs */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Add Workout Form */}
                        {isAdding && (
                            <div className="bg-[#0a0a0a] border border-white/10 p-8 shadow-2xl relative overflow-hidden animate-fadeIn">
                                <div className="absolute top-0 left-0 w-1 h-full bg-[#caa11b]"></div>
                                <h3 className="text-white font-black italic uppercase text-lg mb-6 tracking-wide">NEW <span className="text-[#caa11b]">ENTRY</span></h3>
                                
                                <form onSubmit={handleAddWorkout} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                                    <div>
                                        <label className="text-gray-500 font-black uppercase tracking-widest text-[9px] mb-2 block ml-1">Workout Type</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="e.g. Squats, Deadlift..."
                                            value={newWorkout.type}
                                            onChange={(e) => setNewWorkout({ ...newWorkout, type: e.target.value })}
                                            className="w-full bg-black border border-white/10 px-4 py-3 text-xs font-bold text-white tracking-widest focus:outline-none focus:border-[#caa11b] transition-all placeholder:text-gray-800"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-gray-500 font-black uppercase tracking-widest text-[9px] mb-2 block ml-1">Total Reps / Volume</label>
                                        <input
                                            required
                                            type="number"
                                            min="1"
                                            placeholder="0"
                                            value={newWorkout.count}
                                            onChange={(e) => setNewWorkout({ ...newWorkout, count: e.target.value })}
                                            className="w-full bg-black border border-white/10 px-4 py-3 text-xs font-bold text-white tracking-widest focus:outline-none focus:border-[#caa11b] transition-all placeholder:text-gray-800"
                                        />
                                    </div>
                                    <button
                                        disabled={loading}
                                        type="submit"
                                        className={`w-full py-3 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] text-[10px] hover:shadow-[0_0_20px_rgba(202,161,27,0.4)] transition-all ${loading ? 'opacity-50 grayscale' : ''}`}
                                    >
                                        {loading ? 'SAVING...' : 'ADD TO LOG'}
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* History Table */}
                        <div className="bg-[#050505] border border-white/5 overflow-x-auto shadow-2xl">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white/5 border-b border-white/10">
                                        <th className="p-5 text-gray-400 font-black uppercase tracking-widest text-[9px]">Date</th>
                                        <th className="p-5 text-gray-400 font-black uppercase tracking-widest text-[9px]">Workout Type</th>
                                        <th className="p-5 text-gray-400 font-black uppercase tracking-widest text-[9px] text-right">Rep Count</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {workouts.length > 0 ? (
                                        workouts.map((workout) => (
                                            <tr key={workout._id} className="hover:bg-[#caa11b]/5 transition-colors group">
                                                <td className="p-5 text-gray-500 font-bold tracking-widest text-[10px] uppercase group-hover:text-white transition-colors">
                                                    {new Date(workout.date).toLocaleDateString()}
                                                </td>
                                                <td className="p-5 text-white font-black italic tracking-wide uppercase group-hover:text-[#caa11b] transition-colors">
                                                    {workout.type}
                                                </td>
                                                <td className="p-5 text-[#caa11b] font-black tracking-tighter text-xl text-right">
                                                    {workout.count}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="p-12 text-center text-gray-600 font-bold uppercase tracking-widest text-[10px]">
                                                No workout history logged yet. Start enlisting records!
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Workouts;
