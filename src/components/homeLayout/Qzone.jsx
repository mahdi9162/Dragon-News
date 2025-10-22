import React from 'react';
import swimmingImg from '../../assets/swimming.png';
import classImg from '../../assets/class.png';
import groundImg from '../../assets/playground.png';

const Qzone = () => {
  return (
    <div className="bg-base-200 p-3 rounded-xl">
      <h2 className="font-bold text-xl mb-5">QZone</h2>

      <div className="flex flex-col items-center gap-5">
        <img src={swimmingImg} alt="" />
        <img src={classImg} alt="" />
        <img src={groundImg} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
