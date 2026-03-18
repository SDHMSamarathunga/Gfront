import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ isAuthenticated }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Home', link: '#home' },
        { name: 'Programs', link: '/#programs' },
        { name: 'Memberships', link: '/#memberships' },
        { name: 'Coaches', link: '/#coaches' },
        { name: 'Location', link: '/#location' },
    ];

    const isHome = location.pathname === '/';

    const openModal = () => {
        window.dispatchEvent(new Event('openJoinModal'));
    };

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${isScrolled || !isHome
                ? 'bg-black/95 backdrop-blur-md py-3 shadow-xl'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
                {/* LOGO AREA */}
                {isHome ? (
                    <a href="#home" className="flex items-center space-x-2 group cursor-pointer">
                        <div className="relative">
                            <div className="w-12 h-12 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
                                <img src="/lg.png" alt="Logo" className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(202,161,27,0.4)]" />
                            </div>
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-xl font-black italic tracking-tighter uppercase text-white">
                                FITNESS <span className="text-[#caa11b]">SPORT CENTER</span>
                            </span>
                            <span className="text-[10px] font-bold tracking-[0.2em] text-[#caa11b] uppercase mt-0.5">Performance Elite</span>
                        </div>
                    </a>
                ) : (
                    <Link to="/" className="flex items-center space-x-2 group cursor-pointer">
                        <div className="relative">
                            <div className="w-12 h-12 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
                                <img src="/lg.png" alt="Logo" className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(202,161,27,0.4)]" />
                            </div>
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="text-xl font-black italic tracking-tighter uppercase text-white">
                                FITNESS <span className="text-[#caa11b]">SPORT CENTER</span>
                            </span>
                            <span className="text-[10px] font-bold tracking-[0.2em] text-[#caa11b] uppercase mt-0.5">Performance Elite</span>
                        </div>
                    </Link>
                )}

                {/* DESKTOP MENU */}
                <div className="hidden lg:flex items-center space-x-10">
                    <ul className="flex items-center space-x-8">
                        {menuItems.map((item) => (
                            <li key={item.name}>
                                {item.link.includes('#') && isHome ? (
                                    <a
                                        href={item.link.includes('/#') ? item.link.substring(1) : item.link}
                                        className="relative text-xs font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#caa11b] transition-colors duration-300 group"
                                    >
                                        {item.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#caa11b] transition-all duration-300 group-hover:w-full"></span>
                                    </a>
                                ) : (
                                    <Link
                                        to={item.link.startsWith('#') ? '/' + item.link : item.link}
                                        className="relative text-xs font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#caa11b] transition-colors duration-300 group"
                                    >
                                        {item.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#caa11b] transition-all duration-300 group-hover:w-full"></span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>

                    {isAuthenticated ? (
                        <Link to="/profile" className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center hover:border-[#caa11b] transition-colors group">
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="text-white group-hover:text-[#caa11b]">
                                <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    ) : (
                        <button
                            onClick={openModal}
                            className="relative px-8 py-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] overflow-hidden group transition-all duration-300 hover:text-black"
                        >
                            <span className="relative z-10 transition-colors duration-300">Join THE CLUB</span>
                            <div className="absolute top-0 -left-full w-full h-full bg-[#caa11b] transform skew-x-[30deg] group-hover:left-0 transition-all duration-500 -z-0"></div>
                        </button>
                    )}
                </div>

                {/* MOBILE TOGGLE */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-end gap-1.5 focus:outline-none"
                >
                    <span className={`h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`}></span>
                    <span className={`h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
                    <span className={`h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-2'}`}></span>
                </button>
            </div>

            {/* MOBILE MENU OVERLAY */}
            <div
                className={`lg:hidden fixed inset-0 bg-black/98 backdrop-blur-2xl transition-all duration-500 ease-in-out flex flex-col items-center justify-center space-y-8 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                {menuItems.map((item, index) => (
                    <Link
                        key={item.name}
                        to={item.link}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-3xl font-black italic uppercase tracking-tighter text-white hover:text-[#caa11b] transition-all duration-300 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                            }`}
                        style={{ transitionDelay: `${index * 50}ms` }}
                    >
                        {item.name}
                    </Link>
                ))}
                {isAuthenticated ? (
                    <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="px-12 py-5 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] transform -skew-x-12">
                        Profile
                    </Link>
                ) : (
                    <button onClick={() => { setMobileMenuOpen(false); openModal(); }} className="px-12 py-5 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] transform -skew-x-12">
                        Join THE CLUB
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
