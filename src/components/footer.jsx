import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Footer = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setStatusMessage('');

        emailjs.sendForm(
            'service_dnon7s8', 
            'template_5u6qgzb', 
            form.current, 
            '9fN9kkaFW2mZT_Jof'
        )
        .then((result) => {
            setIsSending(false);
            setShowSuccessPopup(true);
            form.current.reset();
        }, (error) => {
            setIsSending(false);
            setStatusMessage('TRANSMISSION FAILED');
            console.error(error.text);
        });
    };

    return (
        <footer id="location" className="bg-black pt-24 pb-12 overflow-hidden border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                    {/* Left Column - Branding & Info */}
                    <div>
                        <div className="flex items-center space-x-2 group mb-10 cursor-default">
                            <div className="w-10 h-10 bg-[#caa11b] transform -skew-x-12 flex items-center justify-center">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3">
                                    <path d="M6 18h12M12 2v20" />
                                </svg>
                            </div>
                            <span className="text-3xl font-black italic tracking-tighter uppercase text-white">
                                FITNESS <span className="text-[#caa11b]">SPORT CENTER</span>
                            </span>
                        </div>

                        <p className="max-w-md text-gray-500 font-medium leading-relaxed mb-10 text-lg">
                            The ultimate destination for those seeking greatness. We provide the equipment, the environment, and the community. You provide the heart.
                        </p>

                        {/* Contact Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-[#caa11b] font-black uppercase tracking-[0.2em] text-xs mb-4">Location</h4>
                                <p className="text-white font-bold leading-relaxed">
                                    No 237/1 Kurunagala <br /> FITNESS-SPORT-CENTER
                                </p>
                            </div>
                            <div>
                                <h4 className="text-[#caa11b] font-black uppercase tracking-[0.2em] text-xs mb-4">Contact</h4>
                                <p className="text-white font-bold leading-relaxed">
                                    (+94) 77 123 4567 <br /> fitnesssportcenter@gmail.com
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Map Placeholder / Aesthetics */}
                    <div className="relative h-[400px] bg-[#0a0a0a] overflow-hidden border border-white/10 transform rotate-1">
                        <div className="absolute inset-0 bg-[#caa11b] opacity-5 flex items-center justify-center font-black italic text-8xl -rotate-12 select-none">
                            LOCATION
                        </div>

                        <div className="absolute inset-4 border border-white/5 flex flex-col items-center justify-center text-center p-8 bg-[#0a0a0a]/80 backdrop-blur-sm">
                            <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-[10px] mb-4">Find Us</span>
                            <h4 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-6">Opening Hours</h4>
                            <ul className="text-gray-400 font-bold uppercase tracking-widest text-xs space-y-4">
                                <li>Mon - Fri: <span className="text-white ml-2">5:00 AM - 11:00 PM</span></li>
                                <li>Sat - Sun: <span className="text-white ml-2">7:00 AM - 9:00 PM</span></li>
                                <li>Pub. Hol: <span className="text-white ml-2">8:00 AM - 4:00 PM</span></li>
                            </ul>
                            <button className="mt-10 px-8 py-3 border border-[#caa11b] text-[#caa11b] font-black uppercase tracking-widest text-[10px] hover:bg-[#caa11b] hover:text-black transition-all">
                                Get Directions
                            </button>
                        </div>
                    </div>
                </div>


                {/* CONTACT FORM SECTION */}
                <div className="mt-24 max-w-4xl mx-auto border border-white/5 bg-[#0a0a0a] p-10 md:p-16 relative overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#caa11b]/5 -mr-16 -mt-16 rotate-45"></div>

                    <div className="text-center mb-12">
                        <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Connect</span>
                        <h4 className="text-4xl font-black italic uppercase tracking-tighter text-white">GET IN <span className="text-[#caa11b]">TOUCH</span></h4>
                    </div>

                    <form ref={form} className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={sendEmail}>
                        <div className="space-y-6">
                            <input
                                type="text"
                                name="user_name"
                                required
                                placeholder="NAME"
                                className="w-full bg-black border border-white/10 px-6 py-4 text-xs font-bold text-white uppercase tracking-widest focus:outline-none focus:border-[#caa11b] transition-colors placeholder:text-white/20"
                            />
                            <input
                                type="email"
                                name="user_email"
                                required
                                placeholder="EMAIL"
                                className="w-full bg-black border border-white/10 px-6 py-4 text-xs font-bold text-white uppercase tracking-widest focus:outline-none focus:border-[#caa11b] transition-colors placeholder:text-white/20"
                            />
                        </div>
                        <div className="flex flex-col">
                            <textarea
                                name="message"
                                required
                                placeholder="MESSAGE"
                                rows="5"
                                className="w-full h-full bg-black border border-white/10 px-6 py-4 text-xs font-bold text-white uppercase tracking-widest focus:outline-none focus:border-[#caa11b] transition-colors placeholder:text-white/20 resize-none md:min-h-0 min-h-[150px]"
                            ></textarea>
                        </div>
                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={isSending}
                                className={`w-full py-5 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] text-xs transition-all transform hover:scale-[1.01] active:scale-95 translate-y-0 ${isSending ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:shadow-[0_0_30px_rgba(202,161,27,0.4)]'}`}
                            >
                                {isSending ? 'INITIALIZING...' : 'SEND MESSAGE'}
                            </button>
                            {statusMessage && (
                                <p className={`mt-4 text-center font-black uppercase tracking-widest text-[10px] ${statusMessage.includes('SUCCESS') ? 'text-[#caa11b]' : 'text-red-500'}`}>
                                    {statusMessage}
                                </p>
                            )}
                        </div>
                    </form>
                </div>

                {/* Footer Bottom */}
                <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-center gap-6">
                    <p className="text-gray-600 font-bold uppercase tracking-widest text-[10px]">
                        &copy; 2026 FITNESS SPORT CENTER PERFORMANCE. ALL RIGHTS RESERVED.
                    </p>

                    <div className="flex space-x-12 text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                        <a href="#" className="hover:text-[#caa11b] transition-colors">Privacy</a>
                        <a href="#" className="hover:text-[#caa11b] transition-colors">Terms</a>
                        <a href="#" className="hover:text-[#caa11b] transition-colors">Cookie Policy</a>
                    </div>
                </div>

                {/* SUCCESS POPUP */}
                {showSuccessPopup && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl transition-all duration-500">
                        <div className="relative w-full max-w-sm bg-[#0a0a0a] border border-[#caa11b]/30 p-10 text-center shadow-[0_0_50px_rgba(202,161,27,0.15)] flex flex-col items-center">
                            <div className="w-20 h-20 rounded-full border-2 border-[#caa11b] flex items-center justify-center mb-6 text-[#caa11b]">
                                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            
                            <h3 className="text-2xl font-black italic uppercase text-white mb-2 tracking-tighter">MESSAGE <span className="text-[#caa11b]">SENT</span></h3>
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8 leading-relaxed">
                                Message sent successfully. Our team will review your contact request immediately.
                            </p>
                            
                            <button
                                onClick={() => setShowSuccessPopup(false)}
                                className="w-full py-4 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] text-[10px] hover:shadow-[0_0_20px_rgba(202,161,27,0.3)] transition-all transform hover:scale-[1.02] active:scale-95"
                            >
                                Acknowledge
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </footer>
    );
};

export default Footer;
