import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useFetchData } from "./hooks/useFetchData";

const ICON_CONFIG = {
  iconSize: [40, 40],
  iconAnchor: [23, 41],
  popupAnchor: [0, -40],
  shadowUrl: iconShadow,
  shadowSize: [50, 50],
};

const ICONS = {
  opgestegen: L.icon({ ...ICON_CONFIG, iconUrl: "images/icons/helicopter-opgestegen.png" }),
  opgeroepen: L.icon({ ...ICON_CONFIG, iconUrl: "images/icons/helicopter-opgeroepen.png" }),
  geland:     L.icon({ ...ICON_CONFIG, iconUrl: "images/icons/helicopter-geland.png" }),
  geannuleerd: L.icon({ ...ICON_CONFIG, iconUrl: "images/icons/helicopter-geannuleerd.png" }),
};

L.Marker.prototype.options.icon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const STATUSES = ["opgestegen", "opgeroepen", "geland", "geannuleerd"];

const getHeliStatusMarkers = (data) => {
  const currentTime = new Date();

  return data.filter((item) => {
    const hoursDifference = Math.abs(currentTime - new Date(item.timestamp)) / 3600000;
    return hoursDifference <= 24 && item.geo_lat && item.geo_long;
  }).map((item) => {
    const status = STATUSES.find((s) => item.melding.includes(s));
    if (!status) return null;
    return {
      id: item.id,
      lat: item.geo_lat,
      long: item.geo_long,
      melding: item.melding,
      time: item.timestamp,
      icon: ICONS[status],
    };
  }).filter(Boolean);
};

const TraumaHelikopterMap = () => {
  const [data, setData] = useState([]);
  const fetchData = useFetchData("traumahelikopter", setData);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const activeMarkers = getHeliStatusMarkers(data);

  return (
    <div>
      <h1 className="bold">Traumahelikopters afgelopen 24 uur</h1>
      <MapContainer
        center={[52.267333, 5.562025]}
        zoom={8}
        style={{ height: "700px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {activeMarkers.map((marker) => (
          <Marker key={marker.id} position={[marker.lat, marker.long]} icon={marker.icon}>
            <Popup>
              <strong>Tijd:</strong> {new Date(marker.time).toLocaleString("nl-NL")}
              <br />
              {marker.melding}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default TraumaHelikopterMap;
