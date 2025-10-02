import React from "react";
import '../styles/Sidebar.css';

const Sidebar = ({ crimes }) => (
  <div className="sidebar">
    <h2>Crime List</h2>
    <ul>
      {crimes.map(c => (
        <li key={c.id} style={{color: c.crime_type==="Robbery"?"red":c.crime_type==="Assault"?"orange":"green"}}>
          <b>{c.crime_type}</b> in {c.zone} <br/>
          {c.regd_datetime}
        </li>
      ))}
    </ul>
  </div>
);

export default Sidebar;
