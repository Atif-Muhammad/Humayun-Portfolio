import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/sections/Footer';
import PageLoader from '../components/common/PageLoader';
import useLenis from '../hooks/useLenis';

const ClientLayout = () => {
    const [loading, setLoading] = useState(true);
    useLenis(); // Smooth scroll initialization

    return (
        <div className="bg-black text-white selection:bg-accent selection:text-white">
            <AnimatePresence>
              {loading && <PageLoader onComplete={() => setLoading(false)} />}
            </AnimatePresence>
            
            {!loading && (
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <Outlet />
                </main>
                <Footer />
              </div>
            )}
        </div>
    );
};

export default ClientLayout;
