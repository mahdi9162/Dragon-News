import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({ news }) => {
  const { title, image_url, details } = news;

  return (
    <>
      <div className="card bg-base-100 shadow-xl border border-gray-200 mt-4 p-10 ">
        <figure className=" w-full h-[450px] overflow-hidden rounded-2xl mx-auto">
          {' '}
          {/* Added padding around image */}
          <img src={image_url} alt={title} className="w-full object-cover" />
        </figure>
        <h2 className="card-title text-2xl font-bold leading-snug my-5">{title}</h2>
        <p className="text-gray-600 text-justify">{details}</p>
        <div className="mt-5">
          <Link to={`/category/${news.category_id}`} className="btn bg-secondary text-base-100 rounded-lg">
            Back To Category
          </Link>
        </div>
      </div>
    </>
  );
};

export default NewsDetailsCard;
