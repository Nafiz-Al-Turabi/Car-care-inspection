import React from 'react';
import GettingStart from '../../Components/getting-start/GettingStart';
import Pricing from '../../Components/pricing-option/Pricing';
import Contact from '../../Components/Contact';

const Home = () => {
    return (
        <div>
            This is home
            <Contact />
        <GettingStart></GettingStart>
        <Pricing></Pricing>
        </div>
    );
};

export default Home;