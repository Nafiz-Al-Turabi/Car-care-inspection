import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../Shared/Footer';

const Layout = () => {
    return (
        <div className='font-inter'>
            <Outlet />
            <Footer />
        </div>
    );
};

export default Layout;