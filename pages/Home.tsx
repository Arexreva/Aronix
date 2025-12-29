
import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS, POLICIES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/429/1920/1080" 
            alt="Delicious Breakfast" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto">
          <span className="text-white/80 uppercase tracking-widest text-sm font-semibold mb-4">Atlanta's Favorite Brunch</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-6 leading-tight serif-font">
            Authentic, Creative <br className="hidden md:block"/>Morning Favorites
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl font-light">
            Farm-inspired breakfast and lunch made with care in Johns Creek & Alpharetta.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/menus" 
              className="bg-[#B34D2E] text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-[#8F3D25] transition-all shadow-xl hover:-translate-y-1"
            >
              View Menus
            </Link>
            <Link 
              to="/locations" 
              className="bg-white text-[#332D29] px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all shadow-xl hover:-translate-y-1"
            >
              Find a Location
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Items Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 serif-font">Cookhouse Staples</h2>
          <div className="w-24 h-1 bg-[#B34D2E] mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Giant Cinnamon Buns", img: "https://picsum.photos/id/312/600/600" },
            { name: "Signature Quiches", img: "https://picsum.photos/id/163/600/600" },
            { name: "Southern Hash Bowls", img: "https://picsum.photos/id/225/600/600" }
          ].map((item, idx) => (
            <div key={idx} className="group cursor-pointer overflow-hidden rounded-2xl relative shadow-md">
              <img src={item.img} alt={item.name} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white serif-font">{item.name}</h3>
                <p className="text-white/80 text-sm mt-1">Baked fresh every single morning.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Policies / Waitlist Info */}
      <section className="bg-[#B34D2E]/5 py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 serif-font">Our Simple Rules</h2>
            <p className="text-lg text-[#6B6159] mb-8">
              We focus on the food and the hospitality. To keep things moving smoothly for everyone, we follow a few simple guidelines.
            </p>
            <div className="space-y-4">
              {POLICIES.map((policy, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <span className="text-[#B34D2E] text-xl">✓</span>
                  <p className="text-lg font-medium">{policy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-[#E6E0D9]">
            <h3 className="text-2xl font-bold mb-4 serif-font">Planning your visit?</h3>
            <p className="text-[#6B6159] mb-6 italic">
              "Wait times can be long during peak brunch hours because of our high standards and first-come policy. We promise it's worth the wait."
            </p>
            <div className="flex items-center space-x-4">
               <div className="w-12 h-12 rounded-full bg-[#B34D2E] text-white flex items-center justify-center font-bold">1</div>
               <p className="font-semibold text-lg">Arrive as a complete group.</p>
            </div>
            <hr className="my-6 border-[#E6E0D9]"/>
            <div className="flex items-center space-x-4">
               <div className="w-12 h-12 rounded-full bg-[#B34D2E] text-white flex items-center justify-center font-bold">2</div>
               <p className="font-semibold text-lg">Check in with our host.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12 serif-font">What Our Community Says</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="p-8 bg-white rounded-2xl border border-[#E6E0D9] text-left">
              <p className="text-lg mb-4 italic">"{t.content}"</p>
              <div className="flex justify-between items-center mt-6">
                <span className="font-bold text-[#B34D2E]">{t.author}</span>
                <span className="text-sm text-[#6B6159] uppercase tracking-widest">{t.source}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
