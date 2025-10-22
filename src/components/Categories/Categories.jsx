import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const Categories = () => {
  const [catData, setCatData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/categories.json');
        setCatData(res.data);
      } catch (error) {
        console.error('Error Fetching Categories:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return <span className="loading loading-dots loading-xl"></span>;
  }

  return (
    <div>
      <h2 className="font-semibold">All Categories ({catData.length})</h2>
      <div className="grid grid-cols-1 gap-2 mt-4">
        {catData.map((category) => (
          <NavLink
            key={category.id}
            to={`category/${category.id}`}
            className="category-style btn bg-base-100 border-transparent rounded-xl hover:bg-base-200 text-accent font-semibold">
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
