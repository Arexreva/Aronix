
import React from 'react';
import { LOCATIONS } from '../constants';

const Locations: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold serif-font mb-4">Visit Us</h1>
        <p className="text-[#6B6159] text-lg">Two neighborhood spots, one commitment to great food.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {LOCATIONS.map((loc, idx) => (
          <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-[#E6E0D9] flex flex-col">
            <div className="h-64 relative">
              <img 
                src={idx === 0 ? "https://picsum.photos/id/102/800/600" : "https://picsum.photos/id/192/800/600"} 
                alt={loc.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6 bg-[#B34D2E] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                {idx === 0 ? "Original" : "Downtown"}
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col">
              <h2 className="text-3xl font-bold serif-font mb-4">{loc.name}</h2>
              <p className="text-[#6B6159] mb-8 leading-relaxed italic">{loc.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xs uppercase font-bold text-[#B34D2E] tracking-widest mb-3">Address</h3>
                  <p className="text-lg leading-snug">{loc.address}</p>
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`}
                    target="_blank"
                    className="text-[#B34D2E] text-sm font-bold mt-2 inline-block hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
                <div>
                  <h3 className="text-xs uppercase font-bold text-[#B34D2E] tracking-widest mb-3">Contact</h3>
                  <p className="text-lg">{loc.phone}</p>
                  <p className="text-sm text-[#6B6159] mt-1">No reservations accepted.</p>
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-[#E6E0D9]">
                <h3 className="text-xs uppercase font-bold text-[#B34D2E] tracking-widest mb-4">Opening Hours</h3>
                <div className="space-y-2 text-sm font-medium">
                  <div className="flex justify-between">
                    <span className="text-[#6B6159]">Monday</span>
                    <span className="font-bold text-red-600">{loc.hours.mon}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6159]">Tue – Fri</span>
                    <span>{loc.hours.tueFri}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6159]">Sat – Sun</span>
                    <span>{loc.hours.satSun}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-[#F5F1EE] p-10 rounded-3xl text-center">
        <h3 className="text-2xl font-bold serif-font mb-4">Private Events & Catering</h3>
        <p className="text-[#6B6159] max-w-2xl mx-auto mb-8">
          While we don't take reservations during service, we occasionally host private gatherings and offer limited large-party catering. Contact us for details!
        </p>
        <button className="bg-[#332D29] text-white px-8 py-3 rounded-full font-bold hover:bg-black transition-all">
          Inquire Now
        </button>
      </div>
    </div>
  );
};

export default Locations;
