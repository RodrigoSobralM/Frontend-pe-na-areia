import { useState, useEffect } from 'react';
import { AiFillHome, AiOutlineShoppingCart, AiOutlineMessage, AiOutlineUser } from 'react-icons/ai';
import { useNavigate, useLocation } from 'react-router-dom';
import '../css/Footer.css';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState('home');

  const icons = [
    { name: 'home', label: 'Home', icon: <AiFillHome />, path: '/' },
    { name: 'pedido', label: 'Pedidos', icon: <AiOutlineShoppingCart />, path: '/Pedidos' },
    { name: 'chat', label: 'Chat', icon: <AiOutlineMessage />, path: '/chat' }, // ✅ agora leva para o chat
    { name: 'perfil', label: 'Perfil', icon: <AiOutlineUser />, path: '/perfil' },
  ];

  // Mantém o ícone ativo de acordo com a rota atual
  useEffect(() => {
    const current = icons.find(i => i.path === location.pathname);
    if (current) setActive(current.name);
  }, [location.pathname]);

  const handleClick = (item) => {
    setActive(item.name);
    navigate(item.path);
  };

  return (
    <div className="footer">
      {icons.map((item) => (
        <div
          key={item.name}
          className={`footer-item ${active === item.name ? 'active' : ''}`}
          onClick={() => handleClick(item)}
        >
          {item.icon}
          <span>{item.label}</span>
          <div className="indicator"></div>
        </div>
      ))}
    </div>
  );
}
