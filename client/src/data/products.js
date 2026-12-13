// import cappuccino from "../assets/images/products/cappuccino.jpg";
// import latte from "../assets/images/products/latte.jpg";
// import espresso from "../assets/images/products/espresso.jpg";
// import mocha from "../assets/images/products/mocha.jpg";

const products = [
  {
    id: 1,
    name: "Classic Cappuccino",
    category: "Hot Coffee",
    // image: cappuccino,
    price: 299,
    salePrice: 239,
    discount: 20,
    rating: 4.8,
    stock: 20,
    description: "Freshly brewed Arabica coffee with creamy milk foam.",
  },
  {
    id: 2,
    name: "Caramel Latte",
    category: "Latte",
    // image: latte,
    price: 349,
    salePrice: 299,
    discount: 15,
    rating: 4.9,
    stock: 15,
    description: "Smooth espresso blended with steamed milk and caramel.",
  },
  {
    id: 3,
    name: "Espresso",
    category: "Espresso",
    // image: espresso,
    price: 199,
    salePrice: 179,
    discount: 10,
    rating: 4.7,
    stock: 30,
    description: "Strong and rich espresso made from premium beans.",
  },
  {
    id: 4,
    name: "Mocha",
    category: "Chocolate Coffee",
    // image: mocha,
    price: 399,
    salePrice: 329,
    discount: 18,
    rating: 5,
    stock: 12,
    description: "Chocolate-flavoured coffee topped with whipped cream.",
  },
];

export default products;