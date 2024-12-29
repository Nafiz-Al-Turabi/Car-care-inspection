import React from 'react';
import Hero from '../../Components/home/Hero';
import GettingStart from '../../Components/getting-start/GettingStart';
import Pricing from '../../Components/pricing-option/Pricing';
import Contact from '../../Components/Contact';
import WhyChooseUs from '../../Components/home/WhyChooseUs';

const Home = () => {
    return (
        <div>
            <Hero /> 
            <WhyChooseUs />
            <GettingStart></GettingStart>
            <Pricing></Pricing>
            <Contact />
        </div>
    );
};

export default Home;