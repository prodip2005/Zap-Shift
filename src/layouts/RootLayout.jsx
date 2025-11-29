import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Pages/Shred/Navbar';
import Footer from '../Pages/Shred/Footer';

const RootLayout = () => {
    return (
        <div className='max-w-[1680px] mx-auto'>
            <Navbar/>
            <Outlet />
            <Footer/>
        </div>
    );
};

export default RootLayout;