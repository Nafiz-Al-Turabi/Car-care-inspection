import React, { useEffect } from 'react';
import Hero from '../../Components/home/Hero';
import GettingStart from '../../Components/getting-start/GettingStart';
import Pricing from '../../Components/pricing-option/Pricing';
import Contact from '../../Components/Contact';
import WhyChooseUs from '../../Components/home/WhyChooseUs';
import { useLocation } from 'react-router-dom';

const Home = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);
    
    return (
        <div>
            <section id="hero">
                <Hero /> 
            </section>
            <section id="why-choose-us">
                <WhyChooseUs />
            </section>
            <section id="getting-start">
                <GettingStart />
            </section>
            <section id="pricing">
                <Pricing />
            </section>
            <section id="contact">
                <Contact />
            </section>
        </div>
    );
};

export default Home;