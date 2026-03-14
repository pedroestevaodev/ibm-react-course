import { Link } from 'react-router-dom';

const GetStarted = () => {
  return (
    <div className="bg-image">
      <section className="landing-overlay">
        <div className="container landing-content">
          <h1>Paradise Nursery - The Fruit Tree and Citrus Specialists!</h1>
          <p>
            Quality houseplants, curated categories, and easy cart management in one place.
          </p>
          <div className="landing-actions">
            <Link to="/plants" className="primary-btn">
              Get Started
            </Link>
            <Link to="/about" className="secondary-btn">
              About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetStarted;
