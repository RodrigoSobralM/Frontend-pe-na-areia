import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/product-detail.css";

export default function ProductDetail() {
  const { id, pid } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [observations, setObservations] = useState("");

  // Mock data - em produção viria de uma API
  const productData = {
    "mare": {
      "camarao": { name: "Camarão na Moranga", price: 69.9, description: "Camarão fresco com molho de moranga e temperos especiais", image: "https://images.unsplash.com/photo-1604908554027-6c4f2a2d0b7a?w=400&auto=format&fit=crop&q=60" },
      "moqueca": { name: "Moqueca Capixaba", price: 59.9, description: "Peixe fresco com leite de coco, dendê e temperos tradicionais", image: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=400&auto=format&fit=crop&q=60" },
      "casquinha": { name: "Casquinha de Siri", price: 24.9, description: "Siri desfiado com temperos e farofa de dendê", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&auto=format&fit=crop&q=60" },
    },
    "quiosque-azul": {
      "agua": { name: "Água de Coco", price: 9.9, description: "Coco verde natural gelado", image: "https://images.unsplash.com/photo-1542996966-2e31c00bae30?w=400&auto=format&fit=crop&q=60" },
      "batata": { name: "Batata Frita", price: 29.9, description: "Batata frita crocante com sal especial", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&auto=format&fit=crop&q=60" },
      "caipirinha": { name: "Caipirinha", price: 22.9, description: "Cachaça artesanal com limão e açúcar", image: "https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=400&auto=format&fit=crop&q=60" },
    },
    "bar-do-sol": {
      "pastel": { name: "Pastel de Camarão", price: 12.9, description: "Pastel frito recheado com camarão e temperos", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=60" },
      "suco": { name: "Suco Natural", price: 14.9, description: "Suco de frutas frescas da estação", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop&q=60" },
      "hamburguer": { name: "Hambúrguer Artesanal", price: 34.9, description: "Hambúrguer de carne artesanal com ingredientes frescos", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60" },
    },
  };

  const product = productData[id]?.[pid] || { name: "Produto", price: 0, description: "Descrição não disponível", image: "" };
  const total = product.price * quantity;

  const handleOrder = () => {
    // Simula envio do pedido e leva para página de pedidos
    navigate('/Pedidos');
  };

  return (
    <div className="product-detail" role="main" aria-label="Detalhes do produto">
      <div className="product-hero">
        <img src={product.image} alt={product.name} className="product-hero-img" />
      </div>
      
      <div className="product-content">
        <div className="product-header">
          <h2 className="product-title">{product.name}</h2>
          <div className="product-price">R$ {product.price.toFixed(2)}</div>
        </div>
        
        <p className="product-description">{product.description}</p>
        
        <div className="product-quantity">
          <label className="quantity-label">Quantidade</label>
          <div className="quantity-controls">
            <button 
              type="button" 
              className="quantity-btn" 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label="Diminuir quantidade"
            >-</button>
            <span className="quantity-value" aria-live="polite">{quantity}</span>
            <button 
              type="button" 
              className="quantity-btn" 
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Aumentar quantidade"
            >+</button>
          </div>
        </div>
        
        <div className="product-observations">
          <label htmlFor="observations" className="observations-label">Observações (opcional)</label>
          <textarea
            id="observations"
            className="observations-input"
            placeholder="Ex: sem cebola, bem temperado..."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            rows={3}
          />
        </div>
        
        <div className="product-summary">
          <div className="summary-row">
            <span>Subtotal ({quantity}x)</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="product-actions">
          <button className="btn-primary" onClick={handleOrder}>
            Fazer pedido • R$ {total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}


