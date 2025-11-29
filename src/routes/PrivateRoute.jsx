import React from 'react';
import useAuth from '../hooks/useAuth';
import { BallTriangle } from 'react-loader-spinner';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const { user, loading } = useAuth()
    const location=useLocation()
    if (loading) {
        return (
            <div className="flex justify-center  min-h-screen">
                <BallTriangle
                    height={100}
                    width={100}
                    radius={5}
                    color="#4fa94d"
                    ariaLabel="ball-triangle-loading"
                    visible={true}
                />
            </div>
        );
    }

    if (!user) {
        return <Navigate state={location.pathname} to='/login'></Navigate>
    }
    return children;
   
};

export default PrivateRoute;