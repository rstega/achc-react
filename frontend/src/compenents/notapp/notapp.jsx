import React from 'react';
import meronImage from '../Header/image/image/image 1.png';

const NOTApp = () => (
  <div className="container">
    <div className="image-container">
      <img src={meronImage} alt="Speaker" className="speaker-image" />
    </div>
    <div className="text-container">
        <h1 className="speaker-title">Art has theability to open hearts andminds:letps harness thatpotential."</h1>
      <p className="speaker-name">Meron S. Abey, Founder and CEO</p>
      
    </div>
  </div>
);

export default NOTApp;