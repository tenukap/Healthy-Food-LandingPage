// All editable copy, prices and images live here.
const img = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;

// Hero carousel — the bowl in the middle and the thumbnails on the orbit.
export const heroSalads = [
  {
    name: 'Healthy Salad',
    price: 24.0,
    img: img('greek'),
    desc: 'Salad is nutritionally complete food that contains all 27 essential vitamins and minerals, protein, essential fatty acids, carbs, fibre and phytonutrients.',
  },
  {
    name: 'Quinoa Bowl',
    price: 22.5,
    img: img('quinoa'),
    desc: 'Fluffy quinoa with creamy avocado, roasted chickpeas, crisp cucumber and sweet cherry tomatoes — plant protein that keeps you full for hours.',
  },
  {
    name: 'Chicken Caesar',
    price: 26.0,
    img: img('caesar'),
    desc: 'Chargrilled chicken breast over crunchy romaine, golden croutons and shaved parmesan, finished with our light house-made caesar dressing.',
  },
  {
    name: 'Berry Spinach',
    price: 21.0,
    img: img('berry'),
    desc: 'Baby spinach tossed with fresh strawberries, blueberries, toasted walnuts and goat cheese — packed with antioxidants and natural sweetness.',
  },
  {
    name: 'Fiesta Salad',
    price: 23.0,
    img: img('mexican'),
    desc: 'Sweetcorn, black beans, avocado and juicy tomatoes with a squeeze of lime — a bright, zesty bowl full of fibre and healthy fats.',
  },
];

export const fuel = {
  img: img('salmon'),
  paragraphs: [
    'Eating healthy has never been this tasty! Our salads are packed with superfoods, proteins, and fresh greens to keep you energised all day.',
    'Enjoy nutrient-packed, delicious salads made from farm-fresh ingredients. Order now and experience health in every bite! 🥗🌿',
  ],
};

export const menuTabs = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg Salad' },
  { id: 'nonveg', label: 'Non Veg Salad' },
  { id: 'dessert', label: 'Dessert Salad' },
  { id: 'healthy', label: 'Healthy Salad' },
];

export const menuBlurb =
  'The top choice among all our customers, delicious, healthy and a part of an amazing breakfast!';

// Sample menu — replace names, prices and ratings with real ones before launch.
export const menuItems = [
  { id: 1, name: 'Paneer Salad', rate: 4.8, price: 15, img: img('paneer'), cat: ['veg', 'healthy'] },
  { id: 2, name: 'Cabbage Salad', rate: 4.2, price: 5, img: img('cabbage'), cat: ['veg'] },
  { id: 3, name: 'Crunchy Salad', rate: 4.4, price: 10, img: img('crunchy'), cat: ['veg', 'healthy'] },
  { id: 4, name: 'Non Veg Salad', rate: 4.6, price: 15, img: img('salmon'), cat: ['nonveg', 'healthy'] },
  { id: 5, name: 'Greek Salad', rate: 4.7, price: 12, img: img('greek'), cat: ['veg', 'healthy'] },
  { id: 6, name: 'Chicken Caesar', rate: 4.5, price: 14, img: img('caesar'), cat: ['nonveg'] },
  { id: 7, name: 'Berry Salad', rate: 4.9, price: 11, img: img('berry'), cat: ['dessert', 'healthy'] },
  { id: 8, name: 'Fiesta Salad', rate: 4.3, price: 9, img: img('mexican'), cat: ['veg'] },
];

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Shop' },
  { href: '#about', label: 'Recipy' },
  { href: '#contact', label: 'Contact' },
];

export const contact = {
  address: ['123 Salad Street, Foodie Town,', 'NY 56789.'],
  phone: '+1 (555) 123-4567',
  email: 'info@saladfit.com',
  hours: ['Mon – Fri: 11:00 AM – 11:00 PM', 'Sat – Sun: 12:00 PM – 12:00 AM'],
};

// Floating leaves around the hero bowl: x%, y%, width (vw), rotation, blurred, drift x, drift y, delay, hide on small screens
export const heroLeaves = [
  [63.5, 8, 3.6, -25, true, '6px', '10px', 0, false],
  [83, 22, 2.6, 60, false, '-6px', '8px', 1.2, false],
  [95.5, 39, 2.1, -40, false, '5px', '-8px', 0.6, false],
  [61.5, 56, 1.9, 200, false, '-5px', '7px', 2, true],
  [95, 66, 3.0, -20, true, '-7px', '9px', 1.6, true],
  [70, 78, 2.6, 230, false, '6px', '-6px', 0.9, true],
];
