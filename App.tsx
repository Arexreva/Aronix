
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menus from './pages/Menus';
import Locations from './pages/Locations';
import About from './pages/About';
import Gallery from './pages/Gallery';
import AIChat from './components/AIChat';

const Footer: React.FC = () => (
  <footer className="bg-[#332D29] text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2 space-y-6">
        <h2 className="text-3xl font-bold serif-font text-[#B34D2E]">Hen Mother Cookhouse</h2>
        <p className="text-gray-400 max-w-sm">
          Authentic, farm-inspired brunch and lunch with Southern hospitality. Two locations serving Georgia with care and creativity.
        </p>
        <div className="flex space-x-4">
           {/* Simple Social Icons */}
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B34D2E] transition-colors cursor-pointer">IG</div>
           <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B34D2E] transition-colors cursor-pointer">FB</div>
        </div>
      </div>
      <div>
        <h3 className="text-sm uppercase tracking-widest font-bold mb-6 text-[#B34D2E]">Quick Links</h3>
        <ul className="space-y-4 text-gray-400 font-medium">
          <li><a href="#/menus" className="hover:text-white transition-colors">Menus</a></li>
          <li><a href="#/locations" className="hover:text-white transition-colors">Visit Us</a></li>
          <li><a href="#/about" className="hover:text-white transition-colors">Our Story</a></li>
          <li><a href="#/gallery" className="hover:text-white transition-colors">Gallery</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-sm uppercase tracking-widest font-bold mb-6 text-[#B34D2E]">Info</h3>
        <ul className="space-y-4 text-gray-400 font-medium">
          <li>Jobs & Careers</li>
          <li>Privacy Policy</li>
          <li>Terms of Service</li>
          <li>Press Inquiries</li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
      &copy; {new Date().getFullYear()} Hen Mother Cookhouse. All Rights Reserved.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menus" element={<Menus />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>
        <Footer />
        <AIChat />
      </div>
    </Router>
  );
};

export default App;
