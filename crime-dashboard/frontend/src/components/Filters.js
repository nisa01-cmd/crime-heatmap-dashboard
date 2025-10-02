import React, { useEffect, useState } from "react";
import '../styles/Filters.css';

const Filters = ({ setFilters }) => {
  const [types, setTypes] = useState([]);
  const [zones, setZones] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/crime-types").then(res=>res.json()).then(data=>setTypes(data));
    fetch("http://localhost:5000/zones").then(res=>res.json()).then(data=>setZones(data));
  }, []);

  return (
    <div className="filters">
      <select onChange={e=>setFilters(prev=>({...prev,type:e.target.value}))}>
        <option value="">All Types</option>
        {types.map(t=><option key={t} value={t}>{t}</option>)}
      </select>
      <select onChange={e=>setFilters(prev=>({...prev,zone:e.target.value}))}>
        <option value="">All Zones</option>
        {zones.map(z=><option key={z} value={z}>{z}</option>)}
      </select>
      <input type="date" onChange={e=>setFilters(prev=>({...prev,start:e.target.value}))}/>
      <input type="date" onChange={e=>setFilters(prev=>({...prev,end:e.target.value}))}/>
    </div>
  );
};

export default Filters;
