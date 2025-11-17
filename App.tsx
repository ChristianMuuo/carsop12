
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CarDetailPage from './pages/CarDetailPage';
import PaymentPage from './pages/PaymentPage';
import AiToolsPage from './pages/AiToolsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-black text-gray-100">
        <Header />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/car/:id" element={<CarDetailPage />} />
            <Route path="/payment/:id" element={<PaymentPage />} />
            <Route path="/ai-tools" element={<AiToolsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;