import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import RegisterComplaint from './pages/RegisterComplaint';
import TrackComplaint from './pages/TrackComplaint';
import Admin from './pages/Admin';
import { SERVICES } from './constants';
import Layout from "./components/Layout";

// Placeholder pages for simpler implementation
const Placeholder = ({ title }: { title: string }) => (
  <div className="py-20 text-center">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">{title}</h1>
    <p className="text-gray-500">This page is under construction with placeholder content.</p>
  </div>
);

const ServicesPage = () => (
    <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
                <div key={s.id} className="border p-6 rounded-xl hover:shadow-lg transition">
                    <div className="text-4xl mb-4">{s.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                    <p className="text-gray-600 mb-4">{s.description}</p>
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase">{s.category}</span>
                </div>
            ))}
        </div>
    </div>
);

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Placeholder title="About Us" />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<Placeholder title="Contact Us" />} />
          <Route path="/complaint/register" element={<RegisterComplaint />} />
          <Route path="/complaint/track" element={<TrackComplaint />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
