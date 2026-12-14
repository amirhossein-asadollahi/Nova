import React from "react";
import "leaflet/dist/leaflet.css"
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const Maps = () => {
  const positions = [[35.750676, 51.194397]];
  return (
    <div className="my-10 space-y-10">
      <div className="space-y-10">
        <MapContainer className="w-full h-125" center={positions[0]} zoom={13} scrollWheelZoom={true}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={positions[0]}>
            <Popup>دفتر نوا شاپ - شعبه چیتگر</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default Maps;
