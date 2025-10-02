import React, { useState } from "react";
import { MapContainer, TileLayer, Circle, Popup, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import '../styles/MapView.css';
import L from "leaflet";

// Fix default marker icon for React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});
const getColor = (type) => {
  switch(type) { case "Robbery": return "red"; case "Assault": return "orange"; case "Burglary": return "yellow"; default: return "green"; }
};

const LocateMe = () => {
  const map = useMap();
  const [userPos, setUserPos] = useState(null);

  const locateUser = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const { latitude, longitude } = pos.coords;
        setUserPos([latitude, longitude]);   // Save user position
        map.setView([latitude, longitude], 14);
      }, err => {
        alert("Unable to fetch your location.");
        console.error(err);
      });
    } else {
      alert("Geolocation not supported by your browser.");
    }
  };

  return (
    <>
      <button
        onClick={locateUser}
        className="locate-me-btn"
      >
        Locate Me
      </button>

      {userPos && (
        <Marker position={userPos}>
          <Popup>You are here</Popup>
        </Marker>
      )}
    </>
  );
};

const MapView = ({ crimes }) => {
  return (
    <MapContainer center={[19.2158, 73.135]} zoom={12} style={{ height: "600px", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap"/>
      <LocateMe />
      {crimes.map(c => (
        <Circle
          key={c.id}
          center={[c.latitude, c.longitude]}
          radius={200}
          color={getColor(c.crime_type)}
        >
          <Popup>
            <b>{c.crime_type}</b><br/>
            Zone: {c.zone}<br/>
            Date: {c.regd_datetime}<br/>
            Safety: {c.safety_note}
          </Popup>
        </Circle>
      ))}
    </MapContainer>
  );
};

export default MapView;
