import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from '../assets/user.png';
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogout = () => {
    logOut()
      .then(() => {
        alert('Logged Out Successfull');
      })
      .catch((error) => {
        alert(error.message);
      });
  };
  return (
    <>
      <div className="flex justify-between items-center">
        <div className="">
          <h1 className='btn btn-secondary'>{user ? user.displayName : 'User Name'}</h1>
        </div>
        <div className="flex gap-5 text-accent nav-style">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/career">Career</NavLink>
        </div>
        <div className="flex items-center gap-5">
          <img className="w-12 rounded-full" src={user ? user.photoURL : userImg} alt="User Image" />
          {user ? (
            <button onClick={handleLogout} className="btn btn-primary px-10">
              Sign Out
            </button>
          ) : (
            <Link to="/auth/login" className="btn btn-primary px-10">
              Login
            </Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
