import {
  Beef,
  Briefcase,
  Building2,
  CalendarDays,
  GraduationCap,
  Home,
  MapPin,
  PartyPopper,
  School,
  Trophy,
  Users
} from "lucide-react";

// EDIT BUSINESS INFO: Replace placeholders with the real CheeseDogs NC details.
export const business = {
  name: "CheeseDogs NC",
  url: "https://www.cheesedogsnc.com",
  phone: "919-798-1319",
  email: "cheesedogsofnc@gmail.com",
  instagram: "https://www.instagram.com/cheesedogs.nc/",
  facebook: "https://www.facebook.com/profile.php?id=61579955609117",
  serviceArea:
    "Raleigh, Durham, Cary, Apex, Holly Springs, Fuquay-Varina, Garner, Chapel Hill, Wake Forest, and surrounding Triangle NC communities"
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/locations", label: "Schedule" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export const serviceAreas = [
  "Raleigh",
  "Durham",
  "Cary",
  "Apex",
  "Holly Springs",
  "Fuquay-Varina",
  "Garner",
  "Chapel Hill",
  "Wake Forest"
];

// EDIT MENU: Swap these placeholder items for the current cart menu and prices.
export const menuSections = [
  {
    title: "Classic Hot Dogs",
    items: [
      { name: "The Carolina Classic", description: "All-beef dog with mustard, chili, onions, and slaw.", price: "$5" },
      { name: "Backyard Dog", description: "Ketchup, mustard, relish, and diced onion.", price: "$4" },
      { name: "Plain Jane", description: "A simple hot dog ready for picky eaters and quick lunches.", price: "$4" }
    ]
  },
  {
    title: "Cheese Dogs",
    items: [
      { name: "Original CheeseDog", description: "Hot dog loaded with warm cheddar cheese sauce.", price: "$5" },
      { name: "Nacho CheeseDog", description: "Cheese sauce, jalapenos, onions, and crushed chips.", price: "$6" },
      { name: "Mac Stack", description: "Creamy mac, cheddar drizzle, and crispy onions.", price: "$7" }
    ]
  },
  {
    title: "Loaded Dogs",
    items: [
      { name: "The Neighborhood", description: "Chili, cheese, onions, relish, mustard, and slaw.", price: "$7" },
      { name: "Ry Guy Dog", description: "A loaded house-style specialty dog inspired by the current CheeseDogs menu.", price: "$7" },
      { name: "Buffalo Dog", description: "Buffalo heat, cheese, crunchy toppings, and a creamy finish.", price: "$7" }
    ]
  },
  {
    title: "Chili Cheese Dogs",
    items: [
      { name: "Chili Cheese Classic", description: "House-style chili, cheddar sauce, and diced onion.", price: "$6" },
      { name: "Double Chili Cheese", description: "Extra chili, extra cheese, and crushed chips.", price: "$7" }
    ]
  },
  {
    title: "Specialty Dogs",
    items: [
      { name: "The CheeseDog", description: "The signature loaded cheese dog that gives the cart its name.", price: "$8" },
      { name: "The German Heatwave", description: "A bold specialty dog with heat, crunch, and big flavor.", price: "$8" },
      { name: "The Cheeto Dog", description: "A fun, crunchy specialty dog built for adventurous eaters.", price: "$8" }
    ]
  },
  {
    title: "Chips",
    items: [
      { name: "Assorted Chips", description: "Classic kettle, barbecue, sour cream, and kid-friendly options.", price: "$2" }
    ]
  },
  {
    title: "Drinks",
    items: [
      { name: "Cold Canned Drinks", description: "Soda, sparkling water, tea, and seasonal picks.", price: "$2" },
      { name: "Bottled Water", description: "Ice-cold water for events and hot afternoons.", price: "$1" }
    ]
  },
  {
    title: "Event Packages",
    items: [
      { name: "Neighborhood Pop-Up", description: "Cart service for HOAs, pools, and community nights.", price: "Quote" },
      { name: "Corporate Lunch", description: "Fast service for teams, offices, and job sites.", price: "Quote" },
      { name: "Private Party Cart", description: "Birthday parties, graduations, and backyard celebrations.", price: "Quote" }
    ]
  }
];

export const perfectFor = [
  { title: "Neighborhoods", icon: Home },
  { title: "Corporate Events", icon: Briefcase },
  { title: "School Events", icon: School },
  { title: "Breweries", icon: Building2 },
  { title: "Private Parties", icon: PartyPopper },
  { title: "Sports Events", icon: Trophy },
  { title: "HOA Events", icon: Users },
  { title: "Grand Openings", icon: GraduationCap }
];

// EDIT SCHEDULE: Keep upcoming stops current for customers and local SEO.
export const schedule = [
  {
    date: "June 7",
    title: "Apex Neighborhood Night",
    location: "Apex, NC",
    time: "5:00 PM - 8:00 PM",
    note: "Loaded dogs, chips, and cold drinks."
  },
  {
    date: "June 14",
    title: "Raleigh Brewery Pop-Up",
    location: "Raleigh, NC",
    time: "12:00 PM - 4:00 PM",
    note: "Follow socials for the exact taproom announcement."
  },
  {
    date: "June 22",
    title: "Cary Community Pool Lunch",
    location: "Cary, NC",
    time: "11:30 AM - 2:30 PM",
    note: "Family-friendly menu and quick service."
  },
  {
    date: "Booking Now",
    title: "Private Events Across the Triangle",
    location: "Triangle NC",
    time: "Weekdays and weekends",
    note: "Reserve the cart for your HOA, school, office, or party."
  }
];

export const packages = [
  {
    name: "Cart Pop-Up",
    description: "Ideal for neighborhoods, breweries, and public stops that need fast, walk-up service.",
    details: ["Mobile cart setup", "Core menu", "Guest-pay or host-pay options"]
  },
  {
    name: "Private Event",
    description: "A simple, crowd-pleasing setup for birthdays, graduations, sports teams, and backyard parties.",
    details: ["Reserved service window", "Custom topping plan", "Chips and drinks available"]
  },
  {
    name: "Corporate Catering",
    description: "A polished hot dog catering option for offices, job sites, grand openings, and team lunches.",
    details: ["Invoice-friendly quote", "Efficient guest flow", "Menu built for dietary needs"]
  }
];

export const featuredMenu = [
  { title: "Chili Cheese Dog", text: "Warm chili, cheddar sauce, onions, and that classic cart snap.", icon: Beef },
  { title: "Loaded CheeseDog", text: "Cheese sauce, crispy onions, jalapenos, and big event energy.", icon: PartyPopper },
  { title: "Cold Drinks", text: "Easy add-ons that keep the line moving and the crowd happy.", icon: CalendarDays }
];

export const testimonials = [
  {
    quote: "Everyone is still talking about it. Super friendly service, quick setup, and unbelievable cheesy dogs.",
    name: "Peyton C."
  },
  {
    quote: "The dogs are loaded, fresh, and insanely good every single time.",
    name: "Giuseppe B."
  },
  {
    quote: "Guests loved the unique, fun vibe and the food was amazing.",
    name: "Tyler C."
  }
];

export const schemaArea = serviceAreas.map((city) => ({
  "@type": "City",
  name: `${city}, NC`
}));

export const MapIcon = MapPin;
