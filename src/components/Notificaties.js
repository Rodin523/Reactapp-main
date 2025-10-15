import React from 'react';
import './Notificaties.css'; // Styling voor notificaties

const Notificaties = () => {
  const notifications = ['Je hebt deze maand te veel energie verbruikt!', 'Trofee behaald: Zilveren Badge'];

  return (
    <div className="notificaties">
      <h2>Notificaties</h2>
      <ul>
        {notifications.map((notification, index) => (
          <li key={index}>{notification}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notificaties;

