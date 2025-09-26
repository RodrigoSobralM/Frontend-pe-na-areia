import { useParams, useNavigate } from "react-router-dom";
import "../css/restaurant-detail.css";

const CATALOG = {
  mare: {
    name: "Restaurante Maré",
    products: [
      { id: "camarao", name: "Camarão na Moranga", price: 69.9, image: "https://images.unsplash.com/photo-1604908554027-6c4f2a2d0b7a?w=400&auto=format&fit=crop&q=60" },
      { id: "moqueca", name: "Moqueca Capixaba", price: 59.9, image: "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=400&auto=format&fit=crop&q=60" },
      { id: "casquinha", name: "Casquinha de Siri", price: 24.9, image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&auto=format&fit=crop&q=60" },
    ],
  },
  "quiosque-azul": {
    name: "Quiosque Azul",
    products: [
      { id: "agua", name: "Água de Coco", price: 9.9, image: "https://images.unsplash.com/photo-1542996966-2e31c00bae30?w=400&auto=format&fit=crop&q=60" },
      { id: "batata", name: "Batata Frita", price: 29.9, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&auto=format&fit=crop&q=60" },
      { id: "caipirinha", name: "Caipirinha", price: 22.9, image: "https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=400&auto=format&fit=crop&q=60" },
    ],
  },
  "bar-do-sol": {
    name: "Bar do Sol",
    products: [
      { id: "pastel", name: "Pastel de Camarão", price: 12.9, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=60" },
      { id: "suco", name: "Suco Natural", price: 14.9, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop&q=60" },
      { id: "hamburguer", name: "Hambúrguer Artesanal", price: 34.9, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60" },
    ],
  },
};

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = CATALOG[id] || { name: "Restaurante", products: [] };

  const goToProduct = (pid) => {
    navigate(`/restaurante/${id}/produto/${pid}`);
  };

  return (
    <div className="rest-detail" role="main" aria-label={`Produtos de ${data.name}`}>
      <header className="rest-detail-header">
        <h2 className="rest-detail-title">{data.name}</h2>
      </header>

      <div className="product-list" role="list">
        {data.products.map((p) => (
          <button key={p.id} className="product-card" role="listitem" onClick={() => goToProduct(p.id)} aria-label={`${p.name}, R$ ${p.price.toFixed(2)}`}>
            <img className="product-img" src={p.image} alt={`Foto de ${p.name}`} />
            <div className="product-info">
              <div className="product-name">{p.name}</div>
              <div className="product-price">R$ {p.price.toFixed(2)}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}




