import React from 'react';
import Hero from '../components/sections/Hero';
import ProcessSection from '../components/sections/ProcessSection';
import VideosSection from '../components/sections/VideosSection';
import AboutOverlay from '../components/sections/AboutOverlay';
import ServicesSection from '../components/sections/ServicesSection';
import PricingSection from '../components/sections/PricingSection';
import TestimonialMarquee from '../components/sections/TestimonialMarquee';
import ClientTypesSection from '../components/sections/ClientTypesSection';

const ClientHome = () => {
    return (
        <div className="bg-black">
            <Hero />
            <ProcessSection />
            <ClientTypesSection />
            <VideosSection />
            <AboutOverlay />
            {/* <ServicesSection /> */}
            <PricingSection />
            {/* <TestimonialMarquee /> */}
        </div>
    );
};

export default ClientHome;
