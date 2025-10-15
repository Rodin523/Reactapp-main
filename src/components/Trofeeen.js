import React from 'react';
import './Trofeeen.css'; // Voeg styling toe voor trofeeën

const Trofeeen = () => {
  const trophies = ['Gouden Badge', 'Zilveren Badge', 'Bronzen Badge'];

  return (
    <div className="trofeeen">
      <h2>Behaalde Trofeeën</h2>
      <ul>
        {trophies.map((trofee, index) => (
          <li key={index}>{trofee}</li>
        ))}
      </ul>
    </div>
  );
};

export default Trofeeen;

