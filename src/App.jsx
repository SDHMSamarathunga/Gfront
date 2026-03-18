import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import Navbar from './components/navbar'
import Header from './components/header'
import Programs from './components/programes'
import Memberships from './components/membership'
import Coaches from './components/coaches'
import Footer from './components/footer'
import SmoothScroll from 'smooth-scroll'

// Pages
import Signup from './pages/signup'
import Login from './pages/Login'
import Profile from './pages/profile'
import Payment from './pages/payment'
import AlightShedule from './pages/AlightShedule'
import Workouts from './pages/workouts'

// Program Pages
import Bodybuilding from './pages/boadyBuilding'
import CardioElite from './pages/CardioElite'
import CrossFit from './pages/CrossFit'
import Powerlifting from './pages/powerLifting'
import WelcomeModal from './components/welcome'

const Home = () => {
  useEffect(() => {
    new SmoothScroll('a[href*="#"]', {
      speed: 800,
      speedAsDuration: true,
      easing: 'easeInOutCubic',
      offset: 80
    });
  }, []);

  return (
    <>
      <Header />
      <Programs />
      <Memberships />
      <Coaches />
      <Footer />
    </>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );
  const [showJoinModal, setShowJoinModal] = useState(false);

  useEffect(() => {
    const handleAuthChange = () => {
      setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
    };

    const handleOpenModal = () => setShowJoinModal(true);

    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('openJoinModal', handleOpenModal);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('openJoinModal', handleOpenModal);
    };
  }, []);

  return (
    <BrowserRouter>
      <main className="min-h-screen bg-black overflow-x-hidden selection:bg-[#caa11b] selection:text-black text-white">
        <Navbar isAuthenticated={isAuthenticated} />
        <WelcomeModal />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/payment" element={isAuthenticated ? <Payment /> : <Navigate to="/login" />} />
          <Route path="/workouts" element={isAuthenticated ? <Workouts /> : <Navigate to="/login" />} />

          {/* Program Routes */}
          <Route path="/bodybuilding" element={<Bodybuilding />} />
          <Route path="/powerlifting" element={<Powerlifting />} />
          <Route path="/crossfit" element={<CrossFit />} />
          <Route path="/cardio-elite" element={<CardioElite />} />
          <Route path="/schedule" element={<AlightShedule />} />
        </Routes>

        {/* GLOBAL JOIN MODAL */}
        {showJoinModal && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl transition-all duration-500"
            onClick={() => setShowJoinModal(false)}
          >
            <div
              className="relative w-full max-w-sm bg-[#0a0a0a] border border-white/10 p-10 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowJoinModal(false)}
                className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <span className="text-[#caa11b] font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">Entrance</span>
              <h3 className="text-3xl font-black italic uppercase text-white mb-8 tracking-tighter">SELECT <span className="text-[#caa11b]">PATH</span></h3>

              <div className="flex flex-col gap-4">
                <Link
                  to="/login"
                  onClick={() => setShowJoinModal(false)}
                  className="w-full py-5 bg-[#caa11b] text-black font-black uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_20px_rgba(202,161,27,0.3)] transition-all no-underline inline-block rounded-none text-center"
                >
                  Member Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setShowJoinModal(false)}
                  className="w-full py-5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-xs hover:border-[#caa11b] hover:text-[#caa11b] transition-all no-underline inline-block rounded-none text-center"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </BrowserRouter>
  )
}

export default App