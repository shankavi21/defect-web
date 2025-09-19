import React, { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import { collection, onSnapshot } from "firebase/firestore";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function LiveLocation() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "locations"), (snapshot) => {
      setLocations(snapshot.docs.map((doc) => doc.data()));
    });

    return () => unsub();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Employee Live Locations</h2>

      {/* Map */}
      <MapContainer
        center={[7.8731, 80.7718]} // default center (Sri Lanka)
        zoom={7}
        style={{ height: "400px", width: "100%", marginBottom: "20px" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {locations.map((loc, index) => (
          <Marker key={index} position={[loc.lat, loc.lng]}>
            <Popup>
              <b>Employee ID:</b> {loc.employeeId} <br />
              <b>Last Updated:</b>{" "}
              {new Date(loc.updatedAt.seconds * 1000).toLocaleString()}
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Table */}
      <table className="table table-bordered shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Employee ID</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {locations.map((loc, i) => (
            <tr key={i}>
              <td>{loc.employeeId}</td>
              <td>{loc.lat}</td>
              <td>{loc.lng}</td>
              <td>
                {new Date(loc.updatedAt.seconds * 1000).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
