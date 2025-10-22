import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';

const FindUs = () => {
  return (
    <>
      <div>
        <h2 className="text-xl text-primary font-bold mb-4">Find Us On</h2>
        <div >
          <div className="join join-vertical w-full">
            <button className="btn justify-start join-item py-6 rounded-xl">
              <FaFacebook></FaFacebook> Facebook
            </button>
            <button className="btn justify-start join-item py-6 rounded-xl">
              <FaTwitter></FaTwitter> Twitter
            </button>
            <button className="btn justify-start join-item py-6 rounded-xl">
              <FaInstagram></FaInstagram> Instagram
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FindUs;
