
import { MenuCategory, LocationInfo, Testimonial } from './types';

export const LOCATIONS: LocationInfo[] = [
  {
    name: "Johns Creek (Original)",
    address: "11705 Jones Bridge Rd, Suite B201, Johns Creek, GA 30005",
    phone: "(770) 417-8404",
    hours: {
      mon: "Closed",
      tueFri: "7:00 AM – 2:00 PM",
      satSun: "7:30 AM – 2:30 PM"
    },
    description: "The birthplace of Hen Mother, known for its intimate, community-driven charm."
  },
  {
    name: "Alpharetta (Downtown)",
    address: "50 S Main St, Alpharetta, GA 30009",
    phone: "(404) 301-5999",
    hours: {
      mon: "Closed",
      tueFri: "7:00 AM – 2:00 PM",
      satSun: "7:30 AM – 3:00 PM"
    },
    description: "Our historic downtown expansion featuring a larger dining space and exclusive menu items."
  }
];

export const MENUS: Record<string, MenuCategory[]> = {
  breakfastBrunch: [
    {
      title: "Morning Classics",
      items: [
        { name: "Famous Cinnamon Bun", description: "Large, house-made, yeast-raised bun with vanilla bean icing.", price: "$8" },
        { name: "Fluffy Pancakes", description: "Stack of three with whipped butter and pure maple syrup.", price: "$12" },
        { name: "Brioche French Toast", description: "Thick-cut brioche, seasonal berry compote, whipped cream.", price: "$14" },
        { name: "Seasonal Quiche", description: "Rotating flavors with a flaky crust and side of greens.", price: "$13", isVegetarian: true },
        { name: "Breakfast Tacos", description: "Scrambled eggs, chorizo, avocado, radish, cotija cheese.", price: "$13", exclusiveTo: "Alpharetta" }
      ]
    },
    {
      title: "Bowls & Hashes",
      items: [
        { name: "The Mother Hash", description: "Crispy potatoes, roasted peppers, onions, choice of protein, over-easy eggs.", price: "$15" },
        { name: "Veggie Garden Bowl", description: "Quinoa, seasonal roasted vegetables, poached egg, tahini drizzle.", price: "$14", isVegetarian: true }
      ]
    }
  ],
  lunch: [
    {
      title: "Sandwiches & More",
      items: [
        { name: "The Classic Burger", description: "Grass-fed beef, house pickles, special sauce, brioche bun.", price: "$16" },
        { name: "Heirloom BLT", description: "Thick-cut bacon, seasonal tomatoes, butter lettuce, herb aioli.", price: "$14" },
        { name: "Chicken Salad Croissant", description: "House-made chicken salad with grapes and walnuts.", price: "$13", exclusiveTo: "Alpharetta" },
        { name: "Cookhouse Tuna Melt", description: "Sustainable tuna, sharp cheddar, toasted sourdough.", price: "$14", exclusiveTo: "Alpharetta" }
      ]
    }
  ],
  pastries: [
    {
      title: "Baked Daily",
      items: [
        { name: "Strawberry Poppy Scone", description: "Tender scone with fresh berries and glaze.", price: "$4.5" },
        { name: "Morning Cruffin", description: "Croissant-muffin hybrid with rotating fillings.", price: "$6" },
        { name: "Cookhouse Biscuits", description: "Two fluffy biscuits served with house jam.", price: "$7" }
      ]
    }
  ]
};

export const TESTIMONIALS: Testimonial[] = [
  {
    author: "Local Guide",
    content: "Highly praised for creative and delicious breakfast/brunch items. A favorite brunch destination in the Atlanta area.",
    source: "Tripadvisor"
  },
  {
    author: "Food Critic",
    content: "Hen Mother Cookhouse brings its inspired take on classic dishes with house-made flair and creative twists to a second location.",
    source: "Atlanta Magazine"
  }
];

export const POLICIES = [
  "No reservations — First-come, first-served.",
  "Complete parties must be present to be seated.",
  "No modifications to signature dishes to ensure quality and speed.",
  "20% Gratuity may be applied to parties of 6 or more."
];
