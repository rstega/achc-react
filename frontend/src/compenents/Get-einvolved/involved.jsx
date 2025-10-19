// GetInvolved.jsx
const GetInvolved = () => (
  <section className="support-container">
    <div className="description-box">
      <h2>Get Involved</h2>
      <p>Your support enables us to deliver personalized, arts-based trauma healing programs that enrich lives and promote meaningful transformation in communities.</p>
    </div>
    <div className="contact-box">
      <form className="contact-form">
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message..." required></textarea>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  </section>
);

export default GetInvolved;