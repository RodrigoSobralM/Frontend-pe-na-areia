import "../css/restaurant-list.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

const RESTAURANTS = [
  {
    id: "mare",
    name: "Restaurante Maré",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&auto=format&fit=crop&q=60",
    eta: "25–35 min",
    fee: "R$ 6,90",
  },
  {
    id: "quiosque-azul",
    name: "Quiosque Azul",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=60",
    eta: "20–30 min",
    fee: "Grátis",
  },
  {
    id: "bar-do-sol",
    name: "Bar do Sol",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&auto=format&fit=crop&q=60",
    eta: "30–40 min",
    fee: "R$ 5,90",
  },
];

export default function RestaurantList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [debounced, setDebounced] = useState("");

  const goToRestaurant = (id) => {
    navigate(`/restaurante/${id}`, { replace: false });
  };

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim().toLowerCase()), 250);
    return () => clearTimeout(t);
  }, [query]);

  const filtered = useMemo(() => {
    return RESTAURANTS.filter(r => {
      const matchesText = debounced === "" || r.name.toLowerCase().includes(debounced);
      const isFree = !onlyFree || r.fee.toLowerCase().includes("grátis");
      const isFast = !fastOnly || (() => {
        // ETA format "xx–yy min" – consider fast if upper bound <= 30
        const parts = r.eta.split(" ")[0];
        const upper = Number(parts.split("–")[1]);
        return !isNaN(upper) && upper <= 30;
      })();
      return matchesText && isFree && isFast;
    });
  }, [debounced, onlyFree, fastOnly]);

  return (
    <div className="rest-wrapper">
      <div className="rest-toolbar" role="search">
        <input
          className="rest-search"
          type="text"
          placeholder="Buscar restaurante..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar restaurante"
        />
        <div className="rest-filters" role="group" aria-label="Filtros">
          <button
            type="button"
            className={`chip filter ${onlyFree ? "active" : ""}`}
            onClick={() => setOnlyFree(v => !v)}
            aria-pressed={onlyFree}
          >Entrega grátis</button>
          <button
            type="button"
            className={`chip filter ${fastOnly ? "active" : ""}`}
            onClick={() => setFastOnly(v => !v)}
            aria-pressed={fastOnly}
          >Até 30 min</button>
        </div>
      </div>

      <div className="rest-list" role="list" aria-label="Restaurantes disponíveis">
        {filtered.map((r) => (
          <button key={r.id} className="rest-card" onClick={() => goToRestaurant(r.id)} role="listitem" aria-label={`${r.name}, entrega em ${r.eta}, taxa ${r.fee}`}>
            <img className="rest-img" src={r.image} alt={`Foto do ${r.name}`} />
            <div className="rest-info">
              <div className="rest-name">{r.name}</div>
              <div className="rest-meta">
                <span className="chip eta">{r.eta}</span>
                <span className="chip fee">{r.fee}</span>
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="rest-empty" role="status">Nenhum restaurante encontrado.</div>
        )}
      </div>
    </div>
  );
}


