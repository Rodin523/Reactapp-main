import React from 'react';
import './Dashboard.css'; // Styling voor Dashboard

const Dashboard = ({ score }) => {
  const getFaceIcon = () => {
    if (score < 50) {
      return "😞";  // Low score, show sad face
    }
    return "😊";  // High score, show happy face
  };

  return (
    <div className="dashboard">
      <div className="score-display">
        <h2>{getFaceIcon()}</h2>
      </div>
    </div>
  );
};

export default Dashboard;

