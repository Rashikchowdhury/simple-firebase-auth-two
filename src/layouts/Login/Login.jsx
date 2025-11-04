import React from 'react';
import { NavLink } from 'react-router';
import { FacebookAuthProvider, GithubAuthProvider, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from '../../Firebase/fire.init';

const Login = () => {
    const provider = new GoogleAuthProvider();
    const gitProvider = new GithubAuthProvider();
    const fbProvider = new FacebookAuthProvider();

    const handleSingUpWithGoogle = () => {
        signInWithPopup(auth, provider)
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        })
    }

    const handleSingUpWithGithub = () => {
        signInWithPopup(auth, gitProvider)
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        })
    }

    const handleSignInWithFacebook = () => {
        signInWithPopup(auth, fbProvider)
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        })
    }

    return (
        <div>
            <NavLink to={-1}><button className='btn'>Go back</button></NavLink>
            <div className="hero bg-base-200 min-h-screen ">
                <div className="hero-content flex-col lg:flex-row-reverse gap-20">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold">Login now!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <input type="password" className="input" placeholder="Password" />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Login</button>
                                <button onClick={handleSingUpWithGoogle} className="btn btn-neutral mt-4">sign in with google</button>
                                <button onClick={handleSingUpWithGithub} className="btn btn-neutral mt-4">sign in with github</button>
                                <button onClick={handleSignInWithFacebook} className="btn btn-neutral mt-4">sign in with facebook</button>
                            </fieldset>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;