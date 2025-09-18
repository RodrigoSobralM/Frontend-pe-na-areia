import { useState, useEffect } from "react";
import "../css/OrdersPage.css";
import { FaCheckCircle, FaClock, FaMotorcycle, FaUtensils, FaMapMarkerAlt, FaPhoneAlt, FaInfoCircle, FaStar } from "react-icons/fa";

export default function OrdersPage() {
  const [status, setStatus] = useState(1);
  const [lastUpdated, setLastUpdated] = useState("agora");

  const steps = [
    { id: 1, label: "Pedido confirmado", icon: <FaCheckCircle /> },
    { id: 2, label: "Preparando", icon: <FaUtensils /> },
    { id: 3, label: "Saiu para entrega", icon: <FaMotorcycle /> },
    { id: 4, label: "Entregue", icon: <FaClock /> },
  ];

  // Simula mudança automática de status
  useEffect(() => {
    const interval = setInterval(() => {
      setStatus((prev) => (prev < steps.length ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const mm = String(now.getMinutes()).padStart(2, "0");
      setLastUpdated(`${now.getHours()}:${mm}`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="orders-container" role="main" aria-label="Acompanhar pedido">
      <div className="orders-header">
        <div className="orders-title-wrap">
        
        </div>
      </div>
      <div className="orders-main">
        {/* Timeline acessível */}
        <div className="orders-timeline" role="list" aria-label="Progresso do pedido">
          {steps.map((step, index) => (
            <div key={step.id} className="order-step" role="listitem" aria-current={status === step.id ? "step" : undefined}>
              <div className={`order-icon ${status >= step.id ? "active" : ""}`} aria-hidden="true">
                {step.icon}
              </div>
              <p className={`order-label ${status >= step.id ? "active" : ""}`}>
                {step.label}
              </p>
              {index < steps.length - 1 && (
                <div className={`order-line ${status > step.id ? "active" : ""}`} />
              )}
            </div>
          ))}
        </div>

        {/* ETA + status atual */}
        <div className="eta-inline" aria-label="Previsão de entrega">
          <span className="eta-time">25–35 min</span>
          <span className="eta-bullet">•</span>
          <span className="eta-status">{steps.find((s) => s.id === status)?.label}</span>
        </div>

        {/* Resumo do pedido (somente leitura) */}
        <div className="order-card minimal">
          <div className="order-info">
            <h3 className="order-name">Pizza Calabresa</h3>
            <div className="order-meta">
              <div className="order-qty" aria-label="Quantidade do item">1x</div>
              <span className="order-price">R$ 59,90</span>
            </div>
            <span className="order-total">Total: R$ 59,90</span>
          </div>
        </div>
      </div>

      {/* Ação principal */}
      <div className="sticky-actions" role="region" aria-label="Ação do pedido">
        <button className="btn-primary btn-full">Rastrear entregador</button>
      </div>
    </div>
  );
}
