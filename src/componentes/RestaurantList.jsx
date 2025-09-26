import "../css/restaurant-list.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { createPortal } from "react-dom";

export default function RestaurantList() {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [debounced, setDebounced] = useState("");

  // modal state
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
  });
  const [message, setMessage] = useState("");

  const goToRestaurant = (slug) => {
    navigate(`/restaurante/${slug}`, { replace: false });
  };

  // buscar restaurantes da API
  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/restaurants");
      setRestaurants(res.data);
    } catch (err) {
      console.error("Erro ao carregar restaurantes", err);
    }
  };

  // debounce para busca
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim().toLowerCase()), 250);
    return () => clearTimeout(t);
  }, [query]);

  // aplicar filtros
  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const matchesText = debounced === "" || r.name.toLowerCase().includes(debounced);
      const isFree = !onlyFree || (r.fee && r.fee.toLowerCase().includes("grátis"));
      const isFast =
        !fastOnly ||
        (() => {
          if (!r.eta) return false;
          const parts = r.eta.split(" ")[0];
          const upper = Number(parts.split("–")[1]);
          return !isNaN(upper) && upper <= 30;
        })();
      return matchesText && isFree && isFast;
    });
  }, [debounced, onlyFree, fastOnly, restaurants]);

  // handlers do form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post("http://localhost:3000/api/restaurants", form);
      setMessage("✅ Restaurante criado com sucesso!");
      setForm({ name: "", slug: "", description: "", image: "", eta: "", fee: "" });
      setShowModal(false);
      loadRestaurants(); // recarregar lista
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || "Erro ao cadastrar restaurante");
    }
  };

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
            onClick={() => setOnlyFree((v) => !v)}
            aria-pressed={onlyFree}
          >
            Entrega grátis
          </button>
          <button
            type="button"
            className={`chip filter ${fastOnly ? "active" : ""}`}
            onClick={() => setFastOnly((v) => !v)}
            aria-pressed={fastOnly}
          >
            Até 30 min
          </button>
        </div>

        {/* botão para abrir modal */}
        <button type="button" className="chip add" onClick={() => setShowModal(true)}>
          + Novo Restaurante
        </button>
      </div>

      <div className="rest-list" role="list" aria-label="Restaurantes disponíveis">
        {filtered.map((r) => (
          <button
            key={r.id}
            className="rest-card"
            onClick={() => goToRestaurant(r.slug)}
            role="listitem"
            aria-label={`${r.name}, entrega em ${r.eta || "?"}, taxa ${r.fee || "?"}`}
          >
            <img
              className="rest-img"
              src={r.image || "https://via.placeholder.com/150"}
              alt={`Foto do ${r.name}`}
            />
            <div className="rest-info">
              <div className="rest-name">{r.name}</div>
              <div className="rest-meta">
                {r.eta && <span className="chip eta">{r.eta}</span>}
                {r.fee && <span className="chip fee">{r.fee}</span>}
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="rest-empty" role="status">
            Nenhum restaurante encontrado.
          </div>
        )}
      </div>

      {/* modal via portal */}
      {showModal &&
        createPortal(
          <div className="modal-backdrop">
            <div className="modal">
              <h2>Novo Restaurante</h2>
              <form onSubmit={handleSubmit}>
                <input
                  name="name"
                  placeholder="Nome"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <input
                  name="slug"
                  placeholder="Slug (ex: bar-do-sol)"
                  value={form.slug}
                  onChange={handleChange}
                  required
                />
                <textarea
                  name="description"
                  placeholder="Descrição"
                  value={form.description}
                  onChange={handleChange}
                />
                <input
                  name="image"
                  placeholder="URL da imagem"
                  value={form.image}
                  onChange={handleChange}
                />
                <input
                  name="eta"
                  placeholder="Tempo de entrega (ex: 25–35 min)"
                  value={form.eta}
                  onChange={handleChange}
                />
                <input
                  name="fee"
                  placeholder="Taxa de entrega (ex: R$ 5,90 ou Grátis)"
                  value={form.fee}
                  onChange={handleChange}
                />

                <div className="modal-actions">
                  <button type="submit">Salvar</button>
                  <button type="button" onClick={() => setShowModal(false)}>
                    Cancelar
                  </button>
                </div>
              </form>
              {message && <p>{message}</p>}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
