
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { src: "https://picsum.photos/id/292/800/800", title: "Fresh Pastries" },
    { src: "https://picsum.photos/id/312/800/800", title: "Cinnamon Buns" },
    { src: "https://picsum.photos/id/429/800/800", title: "Brunch Spread" },
    { src: "https://picsum.photos/id/163/800/800", title: "Savory Quiche" },
    { src: "https://picsum.photos/id/192/800/800", title: "Alpharetta Interior" },
    { src: "https://picsum.photos/id/225/800/800", title: "The Mother Hash" },
    { src: "https://picsum.photos/id/488/800/800", title: "Espresso Art" },
    { src: "https://picsum.photos/id/493/800/800", title: "Outdoor Seating" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold serif-font mb-4">Gallery</h1>
        <p className="text-[#6B6159] text-lg">A taste of the atmosphere and flavor at Hen Mother Cookhouse.</p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, idx) => (
          <div key={idx} className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
            <img 
              src={img.src} 
              alt={img.title} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xl font-bold serif-font border-b-2 border-white pb-1">{img.title}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center space-y-6">
        <h2 className="text-3xl font-bold serif-font">Follow the Journey</h2>
        <p className="text-[#6B6159]">Join our 28,000+ followers on Instagram for daily specials and behind-the-scenes magic.</p>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          className="inline-flex items-center space-x-2 text-[#B34D2E] font-bold text-xl hover:opacity-75 transition-opacity"
        >
          <span>@hen.mother_cookhouse</span>
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
      </div>
    </div>
  );
};

export default Gallery;
