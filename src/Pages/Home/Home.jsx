import React from 'react';
import GettingStart from '../../Components/getting-start/GettingStart';
import Pricing from '../../Components/pricing-option/Pricing';
import Contact from '../../Components/Contact';

const Home = () => {
    return (
        <div>
            <GettingStart></GettingStart>
            <Pricing></Pricing>
            <Contact />
        </div>
    );
};

export default Home;