import React from 'react';
import Logo from '../components/Logo/Logo';
import { Link, Outlet } from 'react-router';
import AuthImage from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='max-w-[1680px] mx-auto'>
            <Link to='/'><Logo /></Link>
            <div className='flex items-center'>
                <div className='flex-1'>
                    <Outlet />
                </div>

                <div className='flex-1'>
                    <img src={AuthImage} alt="" />
                </div>

            </div>
        </div>
    );
};

export default AuthLayout;