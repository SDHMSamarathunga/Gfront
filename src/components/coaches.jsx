import React from 'react';

const Coaches = () => {
    const coaches = [
        {
            name: "Amal Ranasinha",
            role: "Bodybuilding",
            image: "/bb.jpg",
        },
        {
            name: "Chathura alvis",
            role: "Boxing Elite",
            image: "/BK.jpg",
        },
        {
            name: "Ashanthi perera",
            role: "Yoga Expert",
            image: "/yg.jpg",
        },
        {
            name: "Rajitha hettige",
            role: "Strength Coach",
            image: "/st.jpg",
        },
    ];

    return (
        <section id="coaches" className="py-24 bg-[#050505] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-xs">Our Mentors</span>
                        <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white mt-2">
                            ELITE <span className="text-[#caa11b]">COACHES</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coaches.map((coach, index) => (
                        <div
                            key={index}
                            className="group relative h-[500px] overflow-hidden cursor-pointer bg-[#0a0a0a] grayscale hover:grayscale-0 transition-all duration-700 transform hover:scale-[1.02]"
                        >
                            {/* Coach Image Overlay Filter */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>

                            <img
                                src={coach.image}
                                alt={coach.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <div className="absolute bottom-10 left-8 z-20 transition-all duration-500 transform group-hover:-translate-y-4">
                                <span className="text-[#caa11b] text-xs font-black uppercase tracking-[0.2em] mb-2 block">
                                    {coach.role}
                                </span>
                                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">
                                    {coach.name}
                                </h3>

                                <div className="flex space-x-4 mt-6 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#caa11b] hover:text-black transition-all">
                                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">IG</span>
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#caa11b] hover:text-black transition-all">
                                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">TW</span>
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#caa11b] hover:text-black transition-all">
                                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">FB</span>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative border */}
                            <div className="absolute inset-4 border-2 border-white/5 group-hover:border-[#caa11b]/30 transition-all duration-500 z-10 pointer-events-none"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Coaches;
