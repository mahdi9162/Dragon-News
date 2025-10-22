import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import RightAside from '../components/homeLayout/RightAside';
import { useLoaderData, useParams } from 'react-router';
import NewsDetailsCard from './NewsDetailsCard';

const NewsDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [news, setNews] = useState({});

  useEffect(() => {
    const singleNews = data.find((sinNews) => sinNews.id == id);
    setNews(singleNews);
  }, [data, id]);

  return (
    <>
      <header>
        <Header></Header>
      </header>
      <main>
        {/* Left div */}
        <div className="grid grid-cols-12 w-11/12 mx-auto gap-10">
          <section className="col-span-9">
            <h2 className="font-semibold text-xl">News Details</h2>
            <NewsDetailsCard news={news}></NewsDetailsCard>
          </section>
          {/* Right Div */}
          <aside className="col-span-3">
            <RightAside></RightAside>
          </aside>
        </div>
      </main>
    </>
  );
};

export default NewsDetails;
