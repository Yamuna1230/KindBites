import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contactUsPage">
      <div className="contactSection container">
        <h2>Contact KindBites</h2>
        <p className="subtitle">Have questions or suggestions? Reach out to our team.</p>

        <div className="row">
          <div className="col-md-6 contactCard">
            <h4>Our Office</h4>
            <p>
              <strong>Address:</strong><br />
              123 Food Aid Street<br />
              Vaddeswaram, Andhra Pradesh 522302
            </p>
            <p>
              <strong>Email:</strong> teamday@kindbites.org<br />
              <strong>Phone:</strong> 9032025629
            </p>
          </div>

          <div className="col-md-6 contactCard">
            <h4>Send Us a Message</h4>
            <form>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Your Name" required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Your Email" required />
              </div>
              <div className="mb-3">
                <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-danger">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;