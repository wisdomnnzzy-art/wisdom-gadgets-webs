/* =====================================
   WISDOM GADGETS - PRODUCTS PAGE
===================================== */

// Connect your existing product collection here.
// If you already have a product array in another JavaScript file,
// assign it to window.WISDOM_PRODUCTS.

const products = window.WISDOM_PRODUCTS || [
  {
    id: 1,
    name: "iPhone 18 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 2350000,
    image: "images/iphone18promax.jpg",
    description: "Premium Apple smartphone."
  },
  {
    id: 2,
    name: "iPhone 17 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 1600000,
    image: "images/iphone17promax.jpg",
    description: "Clean device in excellent condition."
  },
  {
    id: 3,
    name: "Samsung Galaxy S23",
    category: "Samsung",
    storage: "128GB",
    condition: "UK Used",
    price: 400000,
    image: "images/s23.jpg",
    description: "Premium Samsung smartphone."
  },
  {
    id: 4,
    name: "Google Pixel 10 Pro",
    category: "Google Pixel",
    storage: "128GB",
    condition: "Brand New",
    price: 920000,
    image: "images/pixel.jpg",
    description: "Google Pixel smartphone."
  },
  {
    id: 5,
    name: "MacBook Air M2",
    category: "Laptops",
    storage: "256GB SSD",
    condition: "UK Used",
    price: 720000,
    image: "images/macbookm2.jpg",
    description: "Powerful Apple laptop."
  },
  {
    id: 6,
    name: "PlayStation 5 Slim",
    category: "Gaming",
    storage: "1TB",
    condition: "Brand New",
    price: 1350000,
    image: "images/ps5.jpg",
    description: "Next-generation gaming experience."
  },
  {
    id: 7,
    name: "Samsung Galaxy S23",
    category: "Samsung",
    storage: "128GB",
    condition: "UK Used",
    price: 400000,
    image: "images/s23.jpg",
    description: "Premium Samsung Galaxy smartphone."
  },
  {
    id: 8,
    name: "Google Pixel",
    category: "Google Pixel",
    storage: "128GB",
    condition: "Brand New",
    price: 920000,
    image: "images/pixel.jpg",
    description: "Experience Google's smart Android technology."
  },
  {
    id: 9,
    name: "PlayStation 5 Slim",
    category: "Gaming",
    storage: "1TB",
    condition: "Brand New",
    price: 1350000,
    image: "images/ps5.jpg",
    description: "Next-level gaming entertainment."
  },
  {
    id: 10,
    name: "iPhone 16 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 1150000,
    image: "images/iphone16pro.jpg",
    description: "Premium Apple iPhone with powerful features."
  },

  // BRAND NEW IPHONE 14 SERIES
  {
    id: 11,
    name: "iPhone 14",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 545000,
    image: "images/iphone14.jpg",
    description: "Brand New iPhone 14, Physical SIM + eSIM."
  },
  {
    id: 12,
    name: "iPhone 14",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 600000,
    image: "images/iphone14.jpg",
    description: "Brand New iPhone 14, Physical SIM + eSIM."
  },
  {
    id: 13,
    name: "iPhone 14 Plus",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 600000,
    image: "images/iphone14plus.jpg",
    description: "Brand New iPhone 14 Plus."
  },
  {
    id: 14,
    name: "iPhone 14 Plus",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 670000,
    image: "images/iphone14plus.jpg",
    description: "Brand New iPhone 14 Plus."
  },
  {
    id: 15,
    name: "iPhone 14 Plus",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 710000,
    image: "images/iphone14plus.jpg",
    description: "Brand New iPhone 14 Plus."
  },
  {
    id: 16,
    name: "iPhone 14 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 720000,
    image: "images/iphone14pro.jpg",
    description: "Brand New iPhone 14 Pro."
  },
  {
    id: 17,
    name: "iPhone 14 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 780000,
    image: "images/iphone14pro.jpg",
    description: "Brand New iPhone 14 Pro."
  },
  {
    id: 18,
    name: "iPhone 14 Pro Max",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 830000,
    image: "images/iphone14promax.jpg",
    description: "Brand New iPhone 14 Pro Max."
  },
  {
    id: 19,
    name: "iPhone 14 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 900000,
    image: "images/iphone14promax.jpg",
    description: "Brand New iPhone 14 Pro Max."
  },

  // BRAND NEW IPHONE 15 SERIES
  {
    id: 20,
    name: "iPhone 15",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 760000,
    image: "images/iphone15.jpg",
    description: "Brand New iPhone 15."
  },
  {
    id: 21,
    name: "iPhone 15",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 800000,
    image: "images/iphone15.jpg",
    description: "Brand New iPhone 15."
  },
  {
    id: 22,
    name: "iPhone 15 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 800000,
    image: "images/iphone15pro.jpg",
    description: "Brand New iPhone 15 Pro."
  },
  {
    id: 23,
    name: "iPhone 15 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 920000,
    image: "images/iphone15pro.jpg",
    description: "Brand New iPhone 15 Pro."
  },
  {
    id: 24,
    name: "iPhone 15 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 980000,
    image: "images/iphone15promax.jpg",
    description: "Brand New iPhone 15 Pro Max."
  },
  {
    id: 25,
    name: "iPhone 15 Pro Max",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 1180000,
    image: "images/iphone15promax.jpg",
    description: "Brand New iPhone 15 Pro Max."
  },

  // BRAND NEW IPHONE 16 SERIES
  {
    id: 26,
    name: "iPhone 16",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 910000,
    image: "images/iphone16.jpg",
    description: "Brand New iPhone 16."
  },
  {
    id: 27,
    name: "iPhone 16",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1015000,
    image: "images/iphone16.jpg",
    description: "Brand New iPhone 16."
  },
  {
    id: 28,
    name: "iPhone 16 Plus",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 1150000,
    image: "images/iphone16plus.jpg",
    description: "Brand New iPhone 16 Plus."
  },
  {
    id: 29,
    name: "iPhone 16 Plus",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1250000,
    image: "images/iphone16plus.jpg",
    description: "Brand New iPhone 16 Plus."
  },
  {
    id: 30,
    name: "iPhone 16 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "Brand New",
    price: 1300000,
    image: "images/iphone16pro.jpg",
    description: "Brand New iPhone 16 Pro."
  },
  {
    id: 31,
    name: "iPhone 16 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1380000,
    image: "images/iphone16pro.jpg",
    description: "Brand New iPhone 16 Pro."
  },
  {
    id: 32,
    name: "iPhone 16 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1420000,
    image: "images/iphone16promax.jpg",
    description: "Brand New iPhone 16 Pro Max."
  },
  {
    id: 33,
    name: "iPhone 16 Pro Max",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 1500000,
    image: "images/iphone16promax.jpg",
    description: "Brand New iPhone 16 Pro Max."
  },

  // BRAND NEW IPHONE 17 SERIES
  {
    id: 34,
    name: "iPhone 17",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1220000,
    image: "images/iphone17.jpg",
    description: "Brand New iPhone 17."
  },
  {
    id: 35,
    name: "iPhone 17",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 1350000,
    image: "images/iphone17.jpg",
    description: "Brand New iPhone 17."
  },
  {
    id: 36,
    name: "iPhone 17 Air",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1230000,
    image: "images/iphone17air.jpg",
    description: "Brand New iPhone 17 Air."
  },
  {
    id: 37,
    name: "iPhone 17 Air",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 1350000,
    image: "images/iphone17air.jpg",
    description: "Brand New iPhone 17 Air."
  },
  {
    id: 38,
    name: "iPhone 17 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 1950000,
    image: "images/iphone17pro.jpg",
    description: "Brand New iPhone 17 Pro."
  },
  {
    id: 39,
    name: "iPhone 17 Pro",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 2100000,
    image: "images/iphone17pro.jpg",
    description: "Brand New iPhone 17 Pro."
  },
  {
    id: 40,
    name: "iPhone 17 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "Brand New",
    price: 2050000,
    image: "images/iphone17promax.jpg",
    description: "Brand New iPhone 17 Pro Max."
  },
  {
    id: 41,
    name: "iPhone 17 Pro Max",
    category: "iPhone",
    storage: "512GB",
    condition: "Brand New",
    price: 2200000,
    image: "images/iphone17promax.jpg",
    description: "Brand New iPhone 17 Pro Max."
  },
  // UK USED IPHONE SERIES 🇬🇧

  // iPhone XR
  {
    id: 42,
    name: "iPhone XR",
    category: "iPhone",
    storage: "64GB",
    condition: "UK Used",
    price: 210000,
    image: "images/iphonexr.jpg",
    description: "UK Used iPhone XR 64GB. Clean and fully functional."
  },
  {
    id: 43,
    name: "iPhone XR",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 235000,
    image: "images/iphonexr.jpg",
    description: "UK Used iPhone XR 128GB. Clean and fully functional."
  },

  // iPhone 11 Series
  {
    id: 44,
    name: "iPhone 11",
    category: "iPhone",
    storage: "64GB",
    condition: "UK Used",
    price: 245000,
    image: "images/iphone11.jpg",
    description: "UK Used iPhone 11 64GB."
  },
  {
    id: 45,
    name: "iPhone 11",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 275000,
    image: "images/iphone11.jpg",
    description: "UK Used iPhone 11 128GB."
  },
  {
    id: 46,
    name: "iPhone 11",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 295000,
    image: "images/iphone11.jpg",
    description: "UK Used iPhone 11 256GB."
  },
  {
    id: 47,
    name: "iPhone 11 Pro",
    category: "iPhone",
    storage: "64GB",
    condition: "UK Used",
    price: 295000,
    image: "images/iphone11pro.jpg",
    description: "UK Used iPhone 11 Pro 64GB."
  },
  {
    id: 48,
    name: "iPhone 11 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 335000,
    image: "images/iphone11pro.jpg",
    description: "UK Used iPhone 11 Pro 256GB."
  },
  {
    id: 49,
    name: "iPhone 11 Pro Max",
    category: "iPhone",
    storage: "64GB",
    condition: "UK Used",
    price: 320000,
    image: "images/iphone11promax.jpg",
    description: "UK Used iPhone 11 Pro Max 64GB."
  },
  {
    id: 50,
    name: "iPhone 11 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 365000,
    image: "images/iphone11promax.jpg",
    description: "UK Used iPhone 11 Pro Max 256GB."
  },

  // iPhone 12 Series
  {
    id: 51,
    name: "iPhone 12",
    category: "iPhone",
    storage: "64GB",
    condition: "UK Used",
    price: 280000,
    image: "images/iphone12.jpg",
    description: "UK Used iPhone 12 64GB."
  },
  {
    id: 52,
    name: "iPhone 12",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 305000,
    image: "images/iphone12.jpg",
    description: "UK Used iPhone 12 128GB."
  },
  {
    id: 53,
    name: "iPhone 12",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 335000,
    image: "images/iphone12.jpg",
    description: "UK Used iPhone 12 256GB."
  },
  {
    id: 54,
    name: "iPhone 12 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 365000,
    image: "images/iphone12pro.jpg",
    description: "UK Used iPhone 12 Pro 128GB."
  },
  {
    id: 55,
    name: "iPhone 12 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 395000,
    image: "images/iphone12pro.jpg",
    description: "UK Used iPhone 12 Pro 256GB."
  },
  {
    id: 56,
    name: "iPhone 12 Pro",
    category: "iPhone",
    storage: "512GB",
    condition: "UK Used",
    price: 425000,
    image: "images/iphone12pro.jpg",
    description: "UK Used iPhone 12 Pro 512GB."
  },
  {
    id: 57,
    name: "iPhone 12 Pro Max",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 435000,
    image: "images/iphone12promax.jpg",
    description: "UK Used iPhone 12 Pro Max 128GB."
  },
  {
    id: 58,
    name: "iPhone 12 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 475000,
    image: "images/iphone12promax.jpg",
    description: "UK Used iPhone 12 Pro Max 256GB."
  },
  {
    id: 59,
    name: "iPhone 12 Pro Max",
    category: "iPhone",
    storage: "512GB",
    condition: "UK Used",
    price: 500000,
    image: "images/iphone12promax.jpg",
    description: "UK Used iPhone 12 Pro Max 512GB."
  },

  // iPhone 13 Series
  {
    id: 60,
    name: "iPhone 13",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 390000,
    image: "images/iphone13.jpg",
    description: "UK Used iPhone 13 128GB."
  },
  {
    id: 61,
    name: "iPhone 13",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 430000,
    image: "images/iphone13.jpg",
    description: "UK Used iPhone 13 256GB."
  },
  {
    id: 62,
    name: "iPhone 13",
    category: "iPhone",
    storage: "512GB",
    condition: "UK Used",
    price: 460000,
    image: "images/iphone13.jpg",
    description: "UK Used iPhone 13 512GB."
  },
  {
    id: 63,
    name: "iPhone 13 Pro",
    category: "iPhone",
    storage: "128GB",
    condition: "UK Used",
    price: 485000,
    image: "images/iphone13pro.jpg",
    description: "UK Used iPhone 13 Pro 128GB."
  },
  {
    id: 64,
    name: "iPhone 13 Pro",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 520000,
    image: "images/iphone13pro.jpg",
    description: "UK Used iPhone 13 Pro 256GB."
  },
  {
    id: 65,
    name: "iPhone 13 Pro Max",
    category: "iPhone",
    storage: "256GB",
    condition: "UK Used",
    price: 590000,
    image: "images/iphone13promax.jpg",
    description: "UK Used iPhone 13 Pro Max 256GB."
  },
  // ======================================
// SAMSUNG GALAXY S SERIES 🇬🇧
// ======================================

// SAMSUNG S8 SERIES - UK USED
{
  id: 66, name: "Samsung Galaxy S8", category: "Samsung",
  storage: "64GB", condition: "UK Used", price: 155000,
  image: "images/s8.jpg", description: "UK Used Samsung Galaxy S8 64GB."
},
{
  id: 67, name: "Samsung Galaxy S8+", category: "Samsung",
  storage: "64GB", condition: "UK Used", price: 170000,
  image: "images/s8plus.jpg", description: "UK Used Samsung Galaxy S8 Plus 64GB."
},

// SAMSUNG S9 SERIES - UK USED
{
  id: 68, name: "Samsung Galaxy S9", category: "Samsung",
  storage: "64GB", condition: "UK Used", price: 145000,
  image: "images/s9.jpg", description: "UK Used Samsung Galaxy S9 64GB."
},
{
  id: 69, name: "Samsung Galaxy S9", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 160000,
  image: "images/s9.jpg", description: "UK Used Samsung Galaxy S9 128GB."
},
{
  id: 70, name: "Samsung Galaxy S9", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 175000,
  image: "images/s9.jpg", description: "UK Used Samsung Galaxy S9 256GB."
},
{
  id: 71, name: "Samsung Galaxy S9+", category: "Samsung",
  storage: "64GB", condition: "UK Used", price: 195000,
  image: "images/s9plus.jpg", description: "UK Used Samsung Galaxy S9 Plus 64GB."
},
{
  id: 72, name: "Samsung Galaxy S9+", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 210000,
  image: "images/s9plus.jpg", description: "UK Used Samsung Galaxy S9 Plus 128GB."
},
{
  id: 73, name: "Samsung Galaxy S9+", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 225000,
  image: "images/s9plus.jpg", description: "UK Used Samsung Galaxy S9 Plus 256GB."
},

// SAMSUNG S10 SERIES - UK USED
{
  id: 74, name: "Samsung Galaxy S10", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 200000,
  image: "images/s10.jpg", description: "UK Used Samsung Galaxy S10 128GB."
},
{
  id: 75, name: "Samsung Galaxy S10", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 230000,
  image: "images/s10.jpg", description: "UK Used Samsung Galaxy S10 512GB."
},
{
  id: 76, name: "Samsung Galaxy S10+", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 220000,
  image: "images/s10plus.jpg", description: "UK Used Samsung Galaxy S10 Plus 128GB."
},
{
  id: 77, name: "Samsung Galaxy S10+", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 250000,
  image: "images/s10plus.jpg", description: "UK Used Samsung Galaxy S10 Plus 512GB."
},
{
  id: 78, name: "Samsung Galaxy S10+", category: "Samsung",
  storage: "1TB", condition: "UK Used", price: 280000,
  image: "images/s10plus.jpg", description: "UK Used Samsung Galaxy S10 Plus 1TB."
},
{
  id: 79, name: "Samsung Galaxy S10e", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 170000,
  image: "images/s10e.jpg", description: "UK Used Samsung Galaxy S10e 128GB."
},
{
  id: 80, name: "Samsung Galaxy S10e", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 185000,
  image: "images/s10e.jpg", description: "UK Used Samsung Galaxy S10e 256GB."
},
{
  id: 81, name: "Samsung Galaxy S10 5G", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 250000,
  image: "images/s10-5g.jpg", description: "UK Used Samsung Galaxy S10 5G 256GB."
},
{
  id: 82, name: "Samsung Galaxy S10 5G", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 270000,
  image: "images/s10-5g.jpg", description: "UK Used Samsung Galaxy S10 5G 512GB."
},
{
  id: 83, name: "Samsung Galaxy S10 Lite", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 180000,
  image: "images/s10lite.jpg", description: "UK Used Samsung Galaxy S10 Lite 128GB."
},

// SAMSUNG S20 SERIES - UK USED
{
  id: 84, name: "Samsung Galaxy S20", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 220000,
  image: "images/s20.jpg", description: "UK Used Samsung Galaxy S20 128GB."
},
{
  id: 85, name: "Samsung Galaxy S20+", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 250000,
  image: "images/s20plus.jpg", description: "UK Used Samsung Galaxy S20 Plus 128GB."
},
{
  id: 86, name: "Samsung Galaxy S20+", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 270000,
  image: "images/s20plus.jpg", description: "UK Used Samsung Galaxy S20 Plus 256GB."
},
{
  id: 87, name: "Samsung Galaxy S20 Ultra", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 290000,
  image: "images/s20ultra.jpg", description: "UK Used Samsung Galaxy S20 Ultra 128GB."
},
{
  id: 88, name: "Samsung Galaxy S20 Ultra", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 310000,
  image: "images/s20ultra.jpg", description: "UK Used Samsung Galaxy S20 Ultra 256GB."
},
{
  id: 89, name: "Samsung Galaxy S20 Ultra", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 340000,
  image: "images/s20ultra.jpg", description: "UK Used Samsung Galaxy S20 Ultra 512GB."
},
{
  id: 90, name: "Samsung Galaxy S20 FE", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 200000,
  image: "images/s20fe.jpg", description: "UK Used Samsung Galaxy S20 FE 128GB."
},
{
  id: 91, name: "Samsung Galaxy S20 FE", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 220000,
  image: "images/s20fe.jpg", description: "UK Used Samsung Galaxy S20 FE 256GB."
},

// SAMSUNG S21 SERIES - UK USED
{
  id: 92, name: "Samsung Galaxy S21", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 250000,
  image: "images/s21.jpg", description: "UK Used Samsung Galaxy S21 128GB."
},
{
  id: 93, name: "Samsung Galaxy S21", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 270000,
  image: "images/s21.jpg", description: "UK Used Samsung Galaxy S21 256GB."
},
{
  id: 94, name: "Samsung Galaxy S21+", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 280000,
  image: "images/s21plus.jpg", description: "UK Used Samsung Galaxy S21 Plus 128GB."
},
{
  id: 95, name: "Samsung Galaxy S21+", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 300000,
  image: "images/s21plus.jpg", description: "UK Used Samsung Galaxy S21 Plus 256GB."
},
{
  id: 96, name: "Samsung Galaxy S21 Ultra", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 400000,
  image: "images/s21ultra.jpg", description: "UK Used Samsung Galaxy S21 Ultra 128GB."
},
{
  id: 97, name: "Samsung Galaxy S21 Ultra", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 440000,
  image: "images/s21ultra.jpg", description: "UK Used Samsung Galaxy S21 Ultra 256GB."
},
{
  id: 98, name: "Samsung Galaxy S21 Ultra", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 480000,
  image: "images/s21ultra.jpg", description: "UK Used Samsung Galaxy S21 Ultra 512GB."
},
{
  id: 99, name: "Samsung Galaxy S21 FE", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 260000,
  image: "images/s21fe.jpg", description: "UK Used Samsung Galaxy S21 FE 128GB."
},
{
  id: 100, name: "Samsung Galaxy S21 FE", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 280000,
  image: "images/s21fe.jpg", description: "UK Used Samsung Galaxy S21 FE 256GB."
},

// SAMSUNG S22 SERIES - UK USED
{
  id: 101, name: "Samsung Galaxy S22", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 300000,
  image: "images/s22.jpg", description: "UK Used Samsung Galaxy S22 128GB."
},
{
  id: 102, name: "Samsung Galaxy S22", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 330000,
  image: "images/s22.jpg", description: "UK Used Samsung Galaxy S22 256GB."
},
{
  id: 103, name: "Samsung Galaxy S22+", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 320000,
  image: "images/s22plus.jpg", description: "UK Used Samsung Galaxy S22 Plus 128GB."
},
{
  id: 104, name: "Samsung Galaxy S22+", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 350000,
  image: "images/s22plus.jpg", description: "UK Used Samsung Galaxy S22 Plus 256GB."
},
{
  id: 105, name: "Samsung Galaxy S22 Ultra", category: "Samsung",
  storage: "128GB", condition: "UK Used", price: 490000,
  image: "images/s22ultra.jpg", description: "UK Used Samsung Galaxy S22 Ultra 128GB."
},
{
  id: 106, name: "Samsung Galaxy S22 Ultra", category: "Samsung",
  storage: "256GB", condition: "UK Used", price: 530000,
  image: "images/s22ultra.jpg", description: "UK Used Samsung Galaxy S22 Ultra 256GB."
},
{
  id: 107, name: "Samsung Galaxy S22 Ultra", category: "Samsung",
  storage: "512GB", condition: "UK Used", price: 580000,
  image: "images/s22ultra.jpg", description: "UK Used Samsung Galaxy S22 Ultra 512GB."
},
{
  id: 108, name: "Samsung Galaxy S22 Ultra", category: "Samsung",
  storage: "1TB", condition: "UK Used", price: 650000,
  image: "images/s22ultra.jpg", description: "UK Used Samsung Galaxy S22 Ultra 1TB."
},

// SAMSUNG S23 SERIES - BRAND NEW
{
  id: 109, name: "Samsung Galaxy S23", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 390000,
  image: "images/s23.jpg", description: "Brand New Samsung Galaxy S23 128GB."
},
{
  id: 110, name: "Samsung Galaxy S23", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 420000,
  image: "images/s23.jpg", description: "Brand New Samsung Galaxy S23 256GB."
},
{
  id: 111, name: "Samsung Galaxy S23+", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 450000,
  image: "images/s23plus.jpg", description: "Brand New Samsung Galaxy S23 Plus 256GB."
},
{
  id: 112, name: "Samsung Galaxy S23+", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 500000,
  image: "images/s23plus.jpg", description: "Brand New Samsung Galaxy S23 Plus 512GB."
},
{
  id: 113, name: "Samsung Galaxy S23 Ultra", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 625000,
  image: "images/s23ultra.jpg", description: "Brand New Samsung Galaxy S23 Ultra 256GB."
},
{
  id: 114, name: "Samsung Galaxy S23 Ultra", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 680000,
  image: "images/s23ultra.jpg", description: "Brand New Samsung Galaxy S23 Ultra 512GB."
},
{
  id: 115, name: "Samsung Galaxy S23 Ultra", category: "Samsung",
  storage: "1TB", condition: "Brand New", price: 750000,
  image: "images/s23ultra.jpg", description: "Brand New Samsung Galaxy S23 Ultra 1TB."
},
{
  id: 116, name: "Samsung Galaxy S23 FE", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 350000,
  image: "images/s23fe.jpg", description: "Brand New Samsung Galaxy S23 FE 128GB."
},
{
  id: 117, name: "Samsung Galaxy S23 FE", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 380000,
  image: "images/s23fe.jpg", description: "Brand New Samsung Galaxy S23 FE 256GB."
},

// SAMSUNG S24 SERIES - BRAND NEW
{
  id: 118, name: "Samsung Galaxy S24", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 500000,
  image: "images/s24.jpg", description: "Brand New Samsung Galaxy S24 128GB."
},
{
  id: 119, name: "Samsung Galaxy S24", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 540000,
  image: "images/s24.jpg", description: "Brand New Samsung Galaxy S24 256GB."
},
{
  id: 120, name: "Samsung Galaxy S24+", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 600000,
  image: "images/s24plus.jpg", description: "Brand New Samsung Galaxy S24 Plus 256GB."
},
{
  id: 121, name: "Samsung Galaxy S24+", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 650000,
  image: "images/s24plus.jpg", description: "Brand New Samsung Galaxy S24 Plus 512GB."
},
{
  id: 122, name: "Samsung Galaxy S24 Ultra", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 890000,
  image: "images/s24ultra.jpg", description: "Brand New Samsung Galaxy S24 Ultra 256GB."
},
{
  id: 123, name: "Samsung Galaxy S24 Ultra", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 950000,
  image: "images/s24ultra.jpg", description: "Brand New Samsung Galaxy S24 Ultra 512GB."
},
{
  id: 124, name: "Samsung Galaxy S24 Ultra", category: "Samsung",
  storage: "1TB", condition: "Brand New", price: 1050000,
  image: "images/s24ultra.jpg", description: "Brand New Samsung Galaxy S24 Ultra 1TB."
},
{
  id: 125, name: "Samsung Galaxy S24 FE", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 500000,
  image: "images/s24fe.jpg", description: "Brand New Samsung Galaxy S24 FE 128GB."
},
{
  id: 126, name: "Samsung Galaxy S24 FE", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 540000,
  image: "images/s24fe.jpg", description: "Brand New Samsung Galaxy S24 FE 256GB."
},

// SAMSUNG S25 SERIES - BRAND NEW
{
  id: 127, name: "Samsung Galaxy S25", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 700000,
  image: "images/s25.jpg", description: "Brand New Samsung Galaxy S25 128GB."
},
{
  id: 128, name: "Samsung Galaxy S25", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 750000,
  image: "images/s25.jpg", description: "Brand New Samsung Galaxy S25 256GB."
},
{
  id: 129, name: "Samsung Galaxy S25", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 820000,
  image: "images/s25.jpg", description: "Brand New Samsung Galaxy S25 512GB."
},
{
  id: 130, name: "Samsung Galaxy S25+", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 800000,
  image: "images/s25plus.jpg", description: "Brand New Samsung Galaxy S25 Plus 256GB."
},
{
  id: 131, name: "Samsung Galaxy S25+", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 880000,
  image: "images/s25plus.jpg", description: "Brand New Samsung Galaxy S25 Plus 512GB."
},
{
  id: 132, name: "Samsung Galaxy S25 Ultra", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 930000,
  image: "images/s25ultra.jpg", description: "Brand New Samsung Galaxy S25 Ultra 256GB."
},
{
  id: 133, name: "Samsung Galaxy S25 Ultra", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 1050000,
  image: "images/s25ultra.jpg", description: "Brand New Samsung Galaxy S25 Ultra 512GB."
},
{
  id: 134, name: "Samsung Galaxy S25 Ultra", category: "Samsung",
  storage: "1TB", condition: "Brand New", price: 1200000,
  image: "images/s25ultra.jpg", description: "Brand New Samsung Galaxy S25 Ultra 1TB."
},
{
  id: 135, name: "Samsung Galaxy S25 Edge", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 900000,
  image: "images/s25edge.jpg", description: "Brand New Samsung Galaxy S25 Edge 256GB."
},
{
  id: 136, name: "Samsung Galaxy S25 Edge", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 980000,
  image: "images/s25edge.jpg", description: "Brand New Samsung Galaxy S25 Edge 512GB."
},
{
  id: 137, name: "Samsung Galaxy S25 FE", category: "Samsung",
  storage: "128GB", condition: "Brand New", price: 650000,
  image: "images/s25fe.jpg", description: "Brand New Samsung Galaxy S25 FE 128GB."
},
{
  id: 138, name: "Samsung Galaxy S25 FE", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 700000,
  image: "images/s25fe.jpg", description: "Brand New Samsung Galaxy S25 FE 256GB."
},
{
  id: 139, name: "Samsung Galaxy S25 FE", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 780000,
  image: "images/s25fe.jpg", description: "Brand New Samsung Galaxy S25 FE 512GB."
},

// SAMSUNG S26 SERIES - BRAND NEW
{
  id: 140, name: "Samsung Galaxy S26", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 1100000,
  image: "images/s26.jpg", description: "Brand New Samsung Galaxy S26 256GB."
},
{
  id: 141, name: "Samsung Galaxy S26", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 1250000,
  image: "images/s26.jpg", description: "Brand New Samsung Galaxy S26 512GB."
},
{
  id: 142, name: "Samsung Galaxy S26+", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 1300000,
  image: "images/s26plus.jpg", description: "Brand New Samsung Galaxy S26 Plus 256GB."
},
{
  id: 143, name: "Samsung Galaxy S26+", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 1450000,
  image: "images/s26plus.jpg", description: "Brand New Samsung Galaxy S26 Plus 512GB."
},
{
  id: 144, name: "Samsung Galaxy S26 Ultra", category: "Samsung",
  storage: "256GB", condition: "Brand New", price: 1500000,
  image: "images/s26ultra.jpg", description: "Brand New Samsung Galaxy S26 Ultra 256GB."
},
{
  id: 145, name: "Samsung Galaxy S26 Ultra", category: "Samsung",
  storage: "512GB", condition: "Brand New", price: 1650000,
  image: "images/s26ultra.jpg", description: "Brand New Samsung Galaxy S26 Ultra 512GB."
},
{
  id: 146, name: "Samsung Galaxy S26 Ultra", category: "Samsung",
  storage: "1TB", condition: "Brand New", price: 1850000,
  image: "images/s26ultra.jpg", description: "Brand New Samsung Galaxy S26 Ultra 1TB."
}
];

let selectedCategory = "All";


const whatsappNumber = "2349015882038";

const productsGrid = document.getElementById("productsGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const productCount = document.getElementById("productCount");


function formatPrice(price) {
  return "₦" + Number(price).toLocaleString("en-NG");
}

// Create WhatsApp order link
function createOrderLink(product) {
  const message =
    `Hello WISDOM GADGETS! 👋\n\n` +
    `I am interested in:\n` +
    `Product: ${product.name}\n` +
    `Storage: ${product.storage}\n` +
    `Condition: ${product.condition}\n` +
    `Price: ${formatPrice(product.price)}\n\n` +
    `Is this product available?`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Create category buttons automatically
function displayCategories() {
  const categories = [
    "All",
    ...new Set(products.map(product => product.category))
  ];

  categoryFilters.innerHTML = categories.map(category => `
    <button
      class="category-btn ${category === selectedCategory ? "active" : ""}"
      data-category="${category}">
      ${category === "All" ? "All Products" : category}
    </button>
  `).join("");

  categoryFilters.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      displayCategories();
      displayProducts();
    });
  });
}

// DISPLAY 10 PRODUCTS BEFORE SHOW MORE
const PRODUCTS_PER_PAGE = 10;
let visibleProductLimit = PRODUCTS_PER_PAGE;

function displayProducts() {
  let filteredProducts = [...products];

  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      product => product.category === selectedCategory
    );
  }

  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm) {
    filteredProducts = filteredProducts.filter(product =>
      [
        product.name,
        product.category,
        product.storage,
        product.condition,
        product.description
      ].join(" ").toLowerCase().includes(searchTerm)
    );
  }

  if (sortSelect.value === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortSelect.value === "az") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  const visibleProducts = filteredProducts.slice(
    6,
    visibleProductLimit
  );

  productCount.textContent =
    `Showing ${visibleProducts.length} of ${filteredProducts.length} Products`;

  emptyState.hidden = filteredProducts.length !== 6;

  productsGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <span class="condition-tag">
          ${product.condition || "Available"}
        </span>

        <img
          src="${product.image || "images/placeholder.jpg"}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.onerror=null;this.src='images/placeholder.jpg';">
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-storage">${product.storage || ""}</p>

        <p class="product-description">
          ${product.description || "Quality device from WISDOM GADGETS."}
        </p>

        <div class="product-price">
          ${formatPrice(product.price)}
        </div>

        <a class="order-btn"
           href="${createOrderLink(product)}"
           target="_blank"
           rel="noopener noreferrer">
          Order on WhatsApp ↗
        </a>
      </div>
    </article>
  `).join("");

  // SHOW MORE BUTTON
  let loadMoreButton = document.getElementById("loadMoreProducts");

  if (!loadMoreButton) {
    loadMoreButton = document.createElement("button");
    loadMoreButton.id = "loadMoreProducts";
    loadMoreButton.className = "load-more-btn";
    productsGrid.insertAdjacentElement("afterend", loadMoreButton);
  }

  if (visibleProducts.length < filteredProducts.length) {
    loadMoreButton.hidden = false;
    loadMoreButton.innerHTML = "See More Products ↓";

    loadMoreButton.onclick = () => {
      visibleProductLimit += PRODUCTS_PER_PAGE;
      displayProducts();
    };
  } else {
    loadMoreButton.hidden = true;
  }
}

// Search listener
searchInput.addEventListener("input", () => {
  visibleProductLimit = PRODUCTS_PER_PAGE;
  displayProducts();
});

// Sorting listener
sortSelect.addEventListener("change", () => {
  visibleProductLimit = PRODUCTS_PER_PAGE;
  displayProducts();
});

// Initial page setup
visibleProductLimit = PRODUCTS_PER_PAGE;