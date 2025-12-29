
import React, { useState } from 'react';
import { MENUS } from '../constants';

const Menus: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'breakfastBrunch' | 'lunch' | 'pastries'>('breakfastBrunch');

  const tabs = [
    { id: 'breakfastBrunch', label: 'Breakfast & Brunch' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'pastries', label: 'Pastries & Goods' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold serif-font mb-4">Our Menus</h1>
        <p className="text-[#6B6159] text-lg max-w-2xl mx-auto">
          Seasonal, quality ingredients meet creative twists. Our menus vary by location and day, with specials crafted daily.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-8 py-3 rounded-full text-lg font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-[#B34D2E] text-white shadow-lg scale-105' 
                : 'bg-white text-[#6B6159] border border-[#E6E0D9] hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Menu Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {MENUS[activeTab].map((category, idx) => (
            <div key={idx} className="space-y-8">
              <div className="flex items-center space-x-4">
                <h2 className="text-3xl font-bold serif-font text-[#B34D2E]">{category.title}</h2>
                <div className="flex-1 h-px bg-[#E6E0D9]"></div>
              </div>
              <div className="space-y-10">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="text-xl font-bold serif-font group-hover:text-[#B34D2E] transition-colors">
                        {item.name}
                        {item.isVegetarian && <span className="ml-2 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-sans uppercase">Veg</span>}
                      </h3>
                      <span className="text-[#B34D2E] font-bold">{item.price}</span>
                    </div>
                    <p className="text-[#6B6159] text-sm leading-relaxed mb-2">{item.description}</p>
                    {item.exclusiveTo && (
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#B34D2E] bg-[#B34D2E]/5 px-2 py-1 rounded">
                        Exclusive to {item.exclusiveTo}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dietary Note */}
      <div className="mt-20 p-8 bg-[#332D29] text-white rounded-3xl text-center">
        <h3 className="text-2xl font-bold mb-4 serif-font">A Note on Dietary Needs</h3>
        <p className="max-w-3xl mx-auto opacity-90">
          Our kitchen is NOT certified gluten-free. While we take measures to minimize cross-contamination, those with severe allergies should exercise caution. Please inform your server of any dietary concerns.
        </p>
      </div>
    </div>
  );
};

export default Menus;
