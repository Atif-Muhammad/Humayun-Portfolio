import React from 'react';
import Hero from '../components/sections/Hero';
import VideosSection from '../components/sections/VideosSection';
import AboutOverlay from '../components/sections/AboutOverlay';
import ServicesSection from '../components/sections/ServicesSection';
import PricingSection from '../components/sections/PricingSection';
import TestimonialMarquee from '../components/sections/TestimonialMarquee';

const ClientHome = () => {
    return (
        <div className="bg-black">
            <Hero />
            <VideosSection />
            <AboutOverlay />
            <ServicesSection />
            <PricingSection />
            <TestimonialMarquee />
        </div>
    );
};

export default ClientHome;
