import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import { Link, useNavigate } from 'react-router';
import axios from 'axios';

const Register = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const { registerUser, updateUserProfile } = useAuth()
    const navigate=useNavigate()

    const handleRegistration = (data) => {

        const profileImg = data.photo[0];

        registerUser(data.email, data.password)
            .then(res => {
                console.log(res.user);
                const formData = new FormData()
                formData.append('image', profileImg)
                const image_Api_Url = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGEURL}`
                axios.post(image_Api_Url, formData).then(res => {
                    const updateProfile = {
                        displayName: data.name,
                        photoURL: res.data.data.url
                    }
                    updateUserProfile(updateProfile).then().catch(error=>{console.log(error);
                    })
                })
                navigate('/')
            })
            .catch(error => {
                console.log(error);

            })

    }
    return (
        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
            <h3 className="text-3xl text-center">Register Account</h3>
            <div className='card-body'>
                <form onSubmit={handleSubmit(handleRegistration)}>
                    <fieldset className="fieldset">
                        {/* Name */}
                        <label className="label">Name</label>
                        <input type="text" {...register('name', { required: true })} className="input" placeholder="Your Name" />
                        {
                            errors.name?.type === 'required' && <p className='text-red-500'>Name is required</p>
                        }

                        {/* Photo */}
                        <label className="label">Photo</label>
                        <input type="file" {...register('photo', { required: true })} className="file-input" placeholder="Your Photo" />
                        {
                            errors.photo?.type === 'required' && <p className='text-red-500'>Photo is required</p>
                        }

                        {/* Email */}
                        <label className="label">Email</label>
                        <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                        {
                            errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
                        }

                        {/* Password */}
                        <label className="label">Password</label>
                        <input type="password" {...register('password', { required: true, minLength: 6, pattern: /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/ })} className="input" placeholder="Password" />
                        {
                            errors.password?.type === 'required' && <p className='text-red-500'>Password is  required</p>
                        }
                        {
                            errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6  character</p>
                        }

                        {
                            errors.password?.type === 'pattern' && <p className='text-red-500'>Password must contain 1 small letter and 1 capital letter</p>
                        }


                        <button className="btn btn-neutral mt-4">Register</button>
                    </fieldset>
                    <p>Already have an account ? <Link to='/login' className='text-blue-600'>Login</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Register;

              
           
            