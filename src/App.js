import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, Button } from 'react-bootstrap';
import { auth, googleProvider } from "./firebase";
import { signInWithPopup, signOut } from "firebase/auth";
import { BasketProvider, useBasket } from './context/BasketContext';

// Імпорт ваших сторінок
import Home from './pages/Home';
import Doctors from './pages/Doctors';
import Services from './pages/Services';
import UserDashboard from './pages/UserDashboard';
import BasketPage from './pages/BasketPage';

const GlobalStyles = () => (
  <style>{`
    body { background-color: #f4f7f6; transition: all 0.3s ease; }
    .glass-card {
      background-color: #ffffff;
      border-radius: 20px;
      padding: 25px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
      border: none;
      margin-bottom: 20px;
    }

    /* ТЕМНИЙ РЕЖИМ - ВИПРАВЛЕННЯ */
    body.dark-mode { background-color: #0d0d0d !important; color: #ffffff !important; }
    
    /* Текст у шапці стає білим */
    body.dark-mode .navbar { background-color: #1a1a1a !important; border-bottom: 1px solid #333; }
    body.dark-mode .navbar .nav-link, 
    body.dark-mode .navbar .navbar-brand { color: #ffffff !important; }

    /* Картки стають темними */
    body.dark-mode .glass-card, 
    body.dark-mode .card,
    body.dark-mode .list-group-item {
      background-color: #1a1a1a !important;
      color: #ffffff !important;
      border: 1px solid #333 !important;
    }

    /* Іконки стають білими */
    body.dark-mode .theme-icon { filter: brightness(0) invert(1) !important; }

    /* ФОТО ЛІКАРІВ - НЕ ЗНИКАЮТЬ */
    body.dark-mode .doctor-avatar, 
    body.dark-mode .card-img-top { filter: none !important; opacity: 1 !important; }
    
    body.dark-mode .text-muted { color: #aaaaaa !important; }
  `}</style>
);

function Navigation() {
  const { basketCount, user, login, logout, darkMode, toggleDarkMode } = useBasket();
  return (
    <Navbar expand="lg" className="bg-white py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">MEDICAL.CORE</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/doctors">Лікарі</Nav.Link>
            <Nav.Link as={Link} to="/services">Послуги</Nav.Link>
            <Nav.Link as={Link} to="/basket">Кошик <Badge bg="danger" pill>{basketCount}</Badge></Nav.Link>
            {user && <Nav.Link as={Link} to="/dashboard">Кабінет</Nav.Link>}
          </Nav>
          <div className="d-flex align-items-center gap-3">
            <Button variant="link" onClick={toggleDarkMode} className="p-0 text-decoration-none fs-4">
              {darkMode ? '☀️' : '🌙'}
            </Button>
            {/* КНОПКА УВІЙТИ - ВІДНОВЛЕНО */}
            {user ? (
              <Button variant="outline-danger" size="sm" onClick={() => {signOut(auth); logout();}}>Вихід</Button>
            ) : (
              <Button variant="outline-primary" size="sm" onClick={() => signInWithPopup(auth, googleProvider).then(r => login(r.user))}>Увійти</Button>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default function App() {
  return (
    <BasketProvider>
      <AppContent />
    </BasketProvider>
  );
}

function AppContent() {
  const { darkMode } = useBasket();
  useEffect(() => { document.body.className = darkMode ? 'dark-mode' : ''; }, [darkMode]);

  return (
    <BrowserRouter>
      <GlobalStyles />
      <Navigation />
      <main className="py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/services" element={<Services />} />
          <Route path="/basket" element={<BasketPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}