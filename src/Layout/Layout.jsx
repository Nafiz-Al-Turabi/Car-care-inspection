import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Footer from '../Shared/Footer';
import Navbar from '../Shared/Navbar';

const Layout = () => {

    const [isFocus, setIsFocus] = useState(false); 
    const navigate = useNavigate();
    const handleScrollToHero = () => {
        navigate("/")
        setIsFocus(false); 
        setTimeout(() => {
            setIsFocus(true);
        }, 0); 
    };
    

    return (
        <div className='font-inter'>
            <Navbar  />
            <Outlet context={{ isFocus, setIsFocus }} />
            <Footer handleScrollToHero={handleScrollToHero} />
        </div>
    );
};

export default Layout;