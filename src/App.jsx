import React from "react";
import "./app.css";

const RESTAURANT_NAME = "[RESTAURANT NAME]";
const CONTACT = "[ADDRESS · PHONE]";

const MENU = [
  {
    title: "Starters",
    items: [
      { name: "Crispy Veg Spring Rolls", desc: "Golden-fried rolls with a sweet chilli dip", price: "[PRICE]" },
      { name: "Chicken Tikka", desc: "Charcoal-grilled, marinated in yogurt and spices", price: "[PRICE]" },
      { name: "Tomato Basil Soup", desc: "Slow-cooked and served with garlic bread", price: "[PRICE]" },
    ],
  },
  {
    title: "Main Course",
    items: [
      { name: "Butter Chicken with Naan", desc: "Creamy tomato gravy, fresh tandoor naan", price: "[PRICE]" },
      { name: "Veg Biryani", desc: "Fragrant basmati rice layered with vegetables and herbs", price: "[PRICE]" },
      { name: "Creamy Alfredo Pasta", desc: "Penne in a rich white sauce with parmesan", price: "[PRICE]" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Chocolate Brownie", desc: "Warm, with vanilla ice cream", price: "[PRICE]" },
      { name: "Gulab Jamun", desc: "Soft milk dumplings in rose-cardamom syrup", price: "[PRICE]" },
      { name: "Fresh Fruit Sundae", desc: "Seasonal fruits, ice cream and nuts", price: "[PRICE]" },
    ],
  },
];

function MenuSection({ title, items }) {
  return (
    <section className="menu-section">
      <h2 className="menu-section__title">{title}</h2>
      {items.map((item) => (
        <div className="menu-item" key={item.name}>
          <div>
            <div className="menu-item__name">{item.name}</div>
            <div className="menu-item__desc">{item.desc}</div>
          </div>
          <div className="menu-item__price">{item.price}</div>
        </div>
      ))}
    </section>
  );
}

export default function App({ accent = "#8A2B1F" }) {
  return (
    <main className="spread" style={{ "--accent": accent }}>
      {/* Left page: menu text */}
      <div className="page page--left">
        <header className="menu-header">
          <div className="menu-header__restaurant">{RESTAURANT_NAME}</div>
          <h1 className="menu-header__title">Our Menu</h1>
        </header>

        {MENU.map((section) => (
          <MenuSection key={section.title} {...section} />
        ))}
      </div>

      {/* Right page: dish photos (images are set in app.css) */}
      <div className="page page--right">
        <div className="photo photo--main" role="img" aria-label="Main dish photo" />

        <div className="photo-row">
          <div className="photo photo--starter" role="img" aria-label="Starter photo" />
          <div className="photo photo--dessert" role="img" aria-label="Dessert photo" />
        </div>

        <footer className="menu-footer">{CONTACT}</footer>
      </div>
    </main>
  );
}