import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import { Link, useLocation } from 'react-router';
import SocialLogin from './SocialLogin';
import { useNavigate } from 'react-router';

const Login = () => {

    const { register, handleSubmit, formState: { errors } } = useForm()
    const location = useLocation()
    const navigate=useNavigate()

    const { signInUser } = useAuth()

    const handleLogin = (data) => {

        signInUser(data.email, data.password).then(res => {
            console.log(res.user);
            navigate(location?.state || '/')

        }).catch(error => {
            console.log(error);

        })

    }
    return (
        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
            <h3 className="text-3xl text-center">Welcome Back</h3>
            <p className="text-center">Please Login</p>
            <div className='card-body'>
                <form onSubmit={handleSubmit(handleLogin)}>
                    <fieldset className="fieldset">

                        {/* Email Field */}
                        <label className="label">Email</label>
                        <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />

                        {
                            errors.email?.type === 'required' && <p className='text-red-500'>Please Enter the Email</p>
                        }

                        {/* Password Field */}
                        <label className="label">Password</label>
                        <input type="password" {...register('password', { required: true, maxLength: 6, pattern: /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/ })} className="input" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-500'>Please Enter the Password</p>
                        }

                        {
                            errors.password?.type === 'maxLength' && <p className='text-red-500'>Password must contain 6 characters</p>
                        }

                        {
                            errors.password?.type === 'pattern' && <p className='text-red-500'>Password must contain 1 capital letter and 1 small letter</p>
                        }

                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                    <p>New to Zap Shift ? <Link className='text-blue-600' to='/register'>Register</Link></p>
                </form>
                <SocialLogin/>
            </div>
        </div>

    );
};

export default Login;