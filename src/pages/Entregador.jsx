import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function Entregador() {
  const [clientePos, setClientePos] = useState({
    lat: -27.6,
    lng: -48.5,
    accuracy: 5,
  });

  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:3000");

    ws.current.onopen = () => {
      console.log("WS conectado (entregador)");
      ws.current.send(JSON.stringify({ type: "identify", role: "rider", orderId: "ORDER-123" }));
    };

    ws.current.onmessage = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.type === "location") {
        const { latitude, longitude, accuracy } = msg.data;
        setClientePos({ lat: latitude, lng: longitude, accuracy });
      }
    };

    return () => ws.current?.close();
  }, []);

  // Simulação de movimento para teste
  useEffect(() => {
    const interval = setInterval(() => {
      setClientePos((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.0005,
        lng: prev.lng + (Math.random() - 0.5) * 0.0005,
        accuracy: 5,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const markerIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer center={[clientePos.lat, clientePos.lng]} zoom={18} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[clientePos.lat, clientePos.lng]} icon={markerIcon} />
        <Circle center={[clientePos.lat, clientePos.lng]} radius={clientePos.accuracy} pathOptions={{ color: "blue", fillColor: "blue", fillOpacity: 0.2 }} />
      </MapContainer>
    </div>
  );
}
