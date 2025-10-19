// Objectives.jsx
// Objectives.jsx
import musicIcon from '../Header/image/logo/music.png';
import videoIcon from '../Header/image/logo/video.png';
import aerIcon from '../Header/image/logo/aer.png';
import loveIcon from '../Header/image/logo/love.png';
import manIcon from '../Header/image/logo/man.png';

const Objectives = () => (
  <section className="section">
    <h1 className="section-title">Objectives</h1>
    <div className="boxes-container">
      <div className="box">
        <img src={manIcon} alt="Healthy Africa icon" />
        <p>Healthy Africa</p>
      </div>
      <div className="box">
        <img src={musicIcon} alt="Give Services icon" />
        <p>Give Services</p>
      </div>
      <div className="box">
        <img src={videoIcon} alt="Promote icon" />
        <p>Promote</p>
      </div>
      <div className="box">
        <img src={aerIcon} alt="Pioneers icon" />
        <p>Pioneers</p>
      </div>
      <div className="box">
        <img src={loveIcon} alt="Help icon" />
        <p>Help</p>
      </div>
    </div>
  </section>
);

export default Objectives;