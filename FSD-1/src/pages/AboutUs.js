import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="aboutUsPage">
      <div className="aboutUsSection">
        <h2 className="sectionTitle">About KindBites</h2>
        <p className="sectionText">Connecting surplus food with those in need since 2023.</p>

        <div className="row mt-4">
          <div className="col-md-6">
            <div className="aboutCard">
              <h4 className="aboutCardTitle">Our Story</h4>
              <p>
                KindBites was founded with a simple mission: to reduce food waste while fighting hunger. 
                We noticed restaurants and households throwing away perfectly good food while many in our 
                community struggled to find their next meal.
              </p>
              <p>
                Our platform bridges this gap by connecting food donors with verified recipients 
                through an efficient, transparent system.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="aboutCard">
              <h4 className="aboutCardTitle">Our Impact</h4>
              <ul className="impactList">
                <li className="impactListItem">5000+ meals donated monthly</li>
                <li className="impactListItem">200+ registered food donors</li>
                <li className="impactListItem">50+ community partners</li>
                <li className="impactListItem">10+ cities served across Andhra Pradesh</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="aboutCard">
            <h4 className="aboutCardTitle">Our Team</h4>
            <p>
              We're a group of passionate developers, social workers, and food industry professionals 
              committed to making a difference in our community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;