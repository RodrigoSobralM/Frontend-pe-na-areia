
import { AiOutlineUser, AiOutlineShoppingCart, AiOutlineHeart, AiOutlineSetting } from 'react-icons/ai';
import '../css/UserPage.css';
import Footer from "../componentes/Footer.jsx"
import Header from "../componentes/Header.jsx"
export default function UserPage() {
  const menuItems = [
    { name: 'Pedidos', icon: <AiOutlineShoppingCart /> },
    { name: 'Perfil', icon: <AiOutlineUser /> },
    { name: 'Configurações', icon: <AiOutlineSetting /> },
  ];

  return (
    <div className="user-page">
 

      {/* Menu do usuário */}
      <section className="user-menu">
        {menuItems.map((item) => (
          <div key={item.name} className="menu-item">
            <div className="icon">{item.icon}</div>
            <span>{item.name}</span>
          </div>
        ))}
      </section>


    </div>
  );
}
