import React, { useEffect, useState } from 'react';
import Hero from '../../Components/home/Hero';
import GettingStart from '../../Components/getting-start/GettingStart';
import Pricing from '../../Components/pricing-option/Pricing';
import Contact from '../../Components/Contact';
import WhyChooseUs from '../../Components/home/WhyChooseUs';
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom';

const Home = () => {
    const [values, setValue] = useState(false)
    const [selectedPrice, setSelectedPrice] = useState(null);
    const { isFocus } = useOutletContext()
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [location]);
    const handleScrollToHero = (price) => {
        // console.log('price', price)
        setSelectedPrice(price);
        setValue(false);
        setTimeout(() => {
            setValue(true);
        }, 0);
    };

    return (
        <div className='overflow-x-hidden'>
            <section id="hero">
                <Hero values={values} selectedPrice={selectedPrice} isFocus={isFocus} />
            </section>
            <section id="why-choose-us">
                <WhyChooseUs />
            </section>
            <section id="getting-start">
                <GettingStart handleScrollToHero={handleScrollToHero} />
            </section>
            <section id="pricing">
                <Pricing handleScrollToHero={handleScrollToHero} />
            </section>
            <section id="contact">
                <Contact />
            </section>
        </div>
    );
};

export default Home;