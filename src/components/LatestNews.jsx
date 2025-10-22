import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 py-4 pl-4 pr-24 text-primary">
      <p className="bg-secondary text-base-100 font-semibold py-2.5 px-6">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover={true}>
        <p className="font-semibold">Match Highlights: Germany vs Spain — as it happened ! Match Highlights: Germany vs Spain as...</p>
        <p className="font-semibold">Match Highlights: Germany vs Spain — as it happened ! Match Highlights: Germany vs Spain as...</p>
        <p className="font-semibold">Match Highlights: Germany vs Spain — as it happened ! Match Highlights: Germany vs Spain as...</p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
