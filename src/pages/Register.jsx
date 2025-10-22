import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
  const { user, setUser, register, updateUser } = use(AuthContext);
  const [nameError, setNameError] = useState('');
  const [passError, setPassError] = useState('');
  const [accountError, setAccountError] = useState('');

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if (name.length < 4) {
      return setNameError('Name must be at least 4 characters long.');
    } else {
      setNameError('');
    }

    if (password.length < 6) {
      return setPassError('Password must be at least 6 characters long.');
    } else {
      setPassError('');
    }

    register(email, password)
      .then((result) => {
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            const user = result.user;
            setUser({ ...user, displayName: name, photoURL: photo });
            navigate('/');
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          return setAccountError('This gmail is already used! Please Login...');
        } else {
          setAccountError('');
        }
      });
  };

  return (
    <div className="flex justify-center min-h-screen items-center">
      <div className="card bg-base-100 w-full max-w-sm md:max-w-2xl py-10 shrink-0 shadow-2xl ">
        <div className="card-body">
          <h2 className="font-semibold text-3xl mb-5 text-center">Register your account</h2>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* Name */}
              <label className="label font-semibold">Your Name</label>
              <input type="text" name="name" className="input w-full" placeholder="Enter your name" required />
              {nameError && <p className="text-red-500 text-sm">{nameError}</p>}
              {/* Photo URL */}
              <label className="label font-semibold">Photo URL</label>
              <input type="text" name="photo" className="input w-full" placeholder="Enter your URL" />
              {/* Email */}
              <label className="label font-semibold">Email</label>
              <input type="email" name="email" className="input w-full" placeholder="Enter your email" required />
              {/* Password */}
              <label className="label font-semibold">Password</label>
              <input type="password" name="password" className="input w-full" placeholder="Enter your password" required />
              {passError && <p className="text-red-500 text-sm">{passError}</p>}

              <div className="mt-2">
                <a className="link link-hover text-secondary">Forgot password?</a>
              </div>
              <div className="text-center">{accountError && <p className="text-red-500 text-sm font-semibold">{accountError}</p>}</div>
              <button type="submit" className="btn btn-neutral mt-4">
                Login
              </button>
              <p className="font-semibold text-center mt-5">
                Already Have an Account ?{' '}
                <Link to="/auth/login" className="text-secondary">
                  Login
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
