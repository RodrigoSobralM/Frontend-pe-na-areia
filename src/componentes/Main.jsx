import "../css/main.css";
import { useState, useRef, useEffect } from "react";
import { MdLocationOn } from "react-icons/md";

function Main() {
  const [praia, setPraia] = useState('');
  const [comercio, setComercio] = useState('');
  const [dropdownPraiaOpen, setDropdownPraiaOpen] = useState(false);
  const [dropdownComercioOpen, setDropdownComercioOpen] = useState(false);
  const [localizacao, setLocalizacao] = useState({ latitude: null, longitude: null });
  const [tentouCapturar, setTentouCapturar] = useState(false); // para não pedir várias vezes

  const praias = [
    "Praia do Rosa",
    "Praia da Joaquina",
    "Praia Brava",
    "Praia Mole",
    "Praia do Campeche"
  ];

  const comercios = [
    "Bar do Sol",
    "Quiosque Azul",
    "Restaurante Maré",
    "Café da Praia",
    "Sorveteria Tropical"
  ];

  const dropdownPraiaRef = useRef();
  const dropdownComercioRef = useRef();

  // Fecha dropdowns ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownPraiaRef.current && !dropdownPraiaRef.current.contains(event.target)) {
        setDropdownPraiaOpen(false);
      }
      if (dropdownComercioRef.current && !dropdownComercioRef.current.contains(event.target)) {
        setDropdownComercioOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Função para capturar localização
  const pegarLocalizacao = () => {
    if (!tentouCapturar && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocalizacao({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (erro) => {
          console.error("Não foi possível obter localização:", erro);
        }
      );
      setTentouCapturar(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!praia || !comercio) {
      alert("Escolha a praia e o comércio.");
      return;
    }

    // Apenas um alerta caso a localização não esteja disponível
    if (!localizacao.latitude || !localizacao.longitude) {
      alert("Aviso: Você não forneceu sua localização. O entregador poderá ter dificuldade em encontrar você.");
      return;
    }

    const mensagem = `Pedido enviado!\nPraia: ${praia}\nComércio: ${comercio}\nLocalização: https://www.google.com/maps/search/?api=1&query=${localizacao.latitude},${localizacao.longitude}`;

    alert(mensagem);
  }

  return (
    <main>
      <div className="h1main">
        <h1>
          <span>
            <MdLocationOn size={25} color="#1ab4f1" /> Ligue a sua localização
          </span>
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Select Praia */}
        <label>
          Qual a sua praia:
          <div
            className="custom-select"
            ref={dropdownPraiaRef}
            onFocus={pegarLocalizacao} // chama ao focar
            tabIndex={0} // necessário para onFocus funcionar em div
            onClick={() => setDropdownPraiaOpen(!dropdownPraiaOpen)}
          >
            <div className="selected">
              {praia || "Selecione uma praia"}
            </div>
            {dropdownPraiaOpen && (
              <ul className="options">
                {praias.map((p, i) => (
                  <li key={i} onClick={() => { setPraia(p); setDropdownPraiaOpen(false); }}>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </label>

        {/* Select Comércio */}
        <label>
          Nome do comércio:
          <div
            className="custom-select"
            ref={dropdownComercioRef}
            onFocus={pegarLocalizacao} // chama ao focar
            tabIndex={0}
            onClick={() => setDropdownComercioOpen(!dropdownComercioOpen)}
          >
            <div className="selected">
              {comercio || "Selecione um comércio"}
            </div>
            {dropdownComercioOpen && (
              <ul className="options">
                {comercios.map((c, i) => (
                  <li key={i} onClick={() => { setComercio(c); setDropdownComercioOpen(false); }}>
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </label>

        <button type="submit">Faça seu pedido</button>
      </form>
    </main>
  )
}

export default Main;
