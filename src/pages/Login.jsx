import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
  const { signIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      // eslint-disable-next-line no-unused-vars
      .then((result) => {
        // console.log(result.user);
        navigate(`${location.state ? location.state : '/'}`);
      })
      .catch((error) => {
        console.log(error.code);
        if (error.code === 'auth/invalid-credential') {
          setError('Incorrect email or password. Please try again.');
        } else {
          setError('An unexpected error occurred. Please try again later.');
        }
      });
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm md:max-w-2xl py-10 shrink-0 shadow-2xl ">
        <div className="card-body">
          <h2 className="font-semibold text-3xl mb-5 text-center">Login your account</h2>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              {/* Email */}
              <label className="label font-semibold">Email</label>
              <input type="email" name="email" className="input w-full" placeholder="Enter your email" />
              {/* Password */}
              <label className="label font-semibold">Password</label>
              <input type="password" name="password" className="input w-full" placeholder="Enter your password" />
              <div>{error && <p className="text-red-500 text-sm mt-2">{error}</p>}</div>
              <div className="mt-2">
                <a className="link link-hover text-secondary">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">
                Login
              </button>
              <p className="font-semibold text-center mt-5">
                Dont’t Have An Account ?{' '}
                <Link to="/auth/register" className="text-secondary">
                  Register
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
