// Responsibilities.jsx
import activityImage from '../Header/image/image/image 2.png';

const Responsibilities = () => (
  <section className="fourth-highlight-wrapper">
    <div className="left-side-wrapper">
      <h1 id="responsibilities">RESPONSIBILITIES</h1>
      <p className="description-wrapper">
        ACHC Ethiopia ensures top-notch care, counseling, and training for art therapy practitioners. We guarantee continued mentorship and development at Gefersa Mental Health Rehabilitation Center.
      </p>
      <button className="cta-button">Learn More</button>
    </div>
    <div className="right-side-wrapper">
      <img src={activityImage} alt="ACHC activity" />
      <div className="links-wrapper">
        <p>Meron S. Abey, Founder & CEO ACHC</p>
      </div>
    </div>
  </section>
);

export default Responsibilities;