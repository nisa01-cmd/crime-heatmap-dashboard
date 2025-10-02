import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import NewsFeed from './components/NewsFeed';
import Filters from './components/Filters';
import './styles/App.css';

function App() {
  const [crimes, setCrimes] = useState([]);
  const [filters, setFilters] = useState({ type: '', zone: '' });

  const fetchCrimes = async () => {
    let url = `http://localhost:5000/data?type=${filters.type}&zone=${filters.zone}`;
    const res = await fetch(url);
    const data = await res.json();
    setCrimes(data);
  };

  useEffect(() => {
    fetchCrimes();
    const interval = setInterval(fetchCrimes, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [filters]);

  return (
    <div className="app-container">
      <Sidebar crimes={crimes} />
      <div className="main-content">
        <Filters setFilters={setFilters} />
        <MapView crimes={crimes} />
        <NewsFeed />
      </div>
    </div>
  );
}

export default App;
