import React, { useEffect, useState } from "react";
import '../styles/NewsFeed.css';

const NewsFeed = () => {
  const [news, setNews] = useState([]);
  const fetchNews = async () => {
    const res = await fetch("http://localhost:5000/news");
    const data = await res.json(); setNews(data);
  };
  useEffect(()=>{fetchNews(); const i=setInterval(fetchNews,30000); return()=>clearInterval(i);},[]);
  return (
    <div className="news-feed">
      <h3>Latest News</h3>
      <ul>{news.map((n,i)=><li key={i}>{n.title} ({n.datetime})</li>)}</ul>
    </div>
  );
};

export default NewsFeed;
