
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      <section className="bg-[#B34D2E] text-white py-24 px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold serif-font mb-6">Born from Passion</h1>
        <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto opacity-90 leading-relaxed">
          Hen Mother Cookhouse is more than just a restaurant. It's a love letter to the Southern kitchen and the creative spirit of breakfast.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6 serif-font">Our Story</h2>
          <div className="space-y-4 text-lg text-[#6B6159] leading-relaxed">
            <p>
              Located originally in Johns Creek, Hen Mother Cookhouse established a reputation for inspired takes on classic dishes with house-made flair. What started as a local neighborhood favorite quickly became a destination for brunch enthusiasts across the Atlanta area.
            </p>
            <p>
              In recent years, we expanded to a second location in Alpharetta’s historic downtown, bringing our signature warmth to a larger space while maintaining the quirkiness and quality that made us who we are.
            </p>
            <p>
              Our founder envisioned a place where "from scratch" wasn't a marketing buzzword, but a daily reality. From our massive, yeast-raised cinnamon buns to our slow-simmered sauces, every plate is handled with intentional care.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/id/1080/400/600" alt="Kitchen Scene" className="rounded-2xl h-80 w-full object-cover mt-8" />
          <img src="https://picsum.photos/id/326/400/600" alt="Fresh Ingredients" className="rounded-2xl h-80 w-full object-cover" />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-16 serif-font">What Defines Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Seasonal Integrity", desc: "We source the best local produce to ensure every dish tastes like the time of year it's served." },
              { title: "Creative Tradition", desc: "We respect the classics (pancakes, omelettes, BLTs) but we're never afraid to give them a modern, quirky twist." },
              { title: "Unwavering Quality", desc: "If we wouldn't serve it to our own mother, it doesn't leave the kitchen. Excellence is our only baseline." }
            ].map((pillar, idx) => (
              <div key={idx} className="space-y-4">
                <div className="w-16 h-16 bg-[#B34D2E]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                   <span className="text-2xl text-[#B34D2E]">0{idx + 1}</span>
                </div>
                <h3 className="text-2xl font-bold serif-font">{pillar.title}</h3>
                <p className="text-[#6B6159] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-[#332D29] text-white rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
           <h2 className="text-4xl md:text-5xl font-bold mb-6 serif-font">Ready to experience it?</h2>
           <p className="text-lg opacity-80 mb-10">We don't take reservations, but we always have a seat for a friend. See you soon!</p>
           <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
             <button className="bg-[#B34D2E] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all">Visit Alpharetta</button>
             <button className="bg-white text-[#332D29] px-10 py-4 rounded-full font-bold hover:scale-105 transition-all">Visit Johns Creek</button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
