import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WelcomeModal from './components/WelcomeModal';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Philosophy from './pages/Philosophy';
import Contact from './pages/Contact';
import PropertyDetail from './pages/PropertyDetail';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25, ease: 'easeIn' } },
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/coleccion" element={<Collection />} />
          <Route path="/filosofia" element={<Philosophy />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/propiedad/:id" element={<PropertyDetail />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('aura-welcome-dismissed');
    if (dismissed) setShowWelcome(false);
  }, []);

  const handleCloseWelcome = () => {
    sessionStorage.setItem('aura-welcome-dismissed', 'true');
    setShowWelcome(false);
  };

  return (
    <BrowserRouter>
      <div className="font-sans antialiased text-aura-dark bg-off-white min-h-screen">
        <WelcomeModal isOpen={showWelcome} onClose={handleCloseWelcome} />
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
