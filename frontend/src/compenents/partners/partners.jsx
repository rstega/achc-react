// Partners.jsx
// Partners.jsx
import partner1 from '../Header/image/image/image 3.png';
import partner2 from '../Header/image/image/image 4.png';
import partner3 from '../Header/image/image/image 5.png';
import partner4 from '../Header/image/image/image 6.png';

const Partners = () => (
  <section className="section">
    <h1 className="section-partners">Partners</h1>
    <div className="boxes-container">
      <div className="box">
        <img src={partner1} alt="Partner organization 1" />
      </div>
      <div className="box">
        <img src={partner2} alt="Partner organization 2" />
      </div>
      <div className="box">
        <img src={partner3} alt="Partner organization 3" />
      </div>
      <div className="box">
        <img src={partner4} alt="Partner organization 4" />
      </div>
    </div>
  </section>
);

export default Partners;