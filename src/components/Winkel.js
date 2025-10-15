import React from 'react';
import './Winkel.css';  // Voeg een CSS-bestand toe voor de winkel styling

const Winkel = () => {
  const products = [
    { name: 'Energiezuinige Lamp', price: 50 },
    { name: 'Slimme Thermostaat', price: 150 },
    { name: 'Zonnepanelen Set', price: 500 },
  ];

  return (
    <div className="winkel">
      <h2>Winkel</h2>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name} - Punten: {product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Winkel;
