import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import UserPage from './pages/UserPage.jsx';
import Header from './componentes/Header.jsx';
import Footer from './componentes/Footer.jsx';
import Pedidos from './pages/OrdersPage.jsx';
import Restaurants from './pages/Restaurants.jsx';
import RestaurantDetail from './pages/RestaurantDetail.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import ChatPage from './pages/ChatPage.jsx'; // ✅ import do chat

function AppShell() {
  const location = useLocation();
  const isOrdersPage = location.pathname.toLowerCase() === '/pedidos';
  const contentStyle = {
    paddingTop: isOrdersPage ? '0px' : '80px',
    paddingBottom: '90px',
  };

  return (
    <div className="app">
      {isOrdersPage ? null : <Header />}

      <div className="page-content" style={contentStyle}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/perfil" element={<UserPage />} />
          <Route path="/Pedidos" element={<Pedidos />} />
          <Route path="/restaurantes" element={<Restaurants />} />
          <Route path="/restaurante/:id" element={<RestaurantDetail />} />
          <Route path="/restaurante/:id/produto/:pid" element={<ProductDetail />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
