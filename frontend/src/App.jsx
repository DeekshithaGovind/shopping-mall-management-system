import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CreateShopPage from './pages/CreateShopPage';
import ShopDetailPage from './pages/ShopDetailPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreateShopPage />} />
            <Route path="/shop/:id" element={<ShopDetailPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="container">
            <p>&copy; 2026 Shopping Mall Management System. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
