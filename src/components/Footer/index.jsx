import {
  FaPinterestSquare,
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
} from 'react-icons/fa'
import './index.css'

const Footer = () => (
  <footer className="footer-container">
    <div className="footer-brand-row">
      <img
        src="/images/footer-logo.svg"
        alt="website-footer-logo"
        className="footer-logo-img"
      />
      <h2 className="footer-brand-heading">Tasty Kitchens</h2>
    </div>
    <p className="footer-description">
      The only thing we are serious about is food.
      <br />
      Contact us on
    </p>
    <div className="footer-social-icons">
      <FaPinterestSquare
        testid="pintrest-social-icon"
        className="footer-social-icon"
      />
      <FaInstagram
        testid="instagram-social-icon"
        className="footer-social-icon"
      />
      <FaTwitter
        testid="twitter-social-icon"
        className="footer-social-icon"
      />
      <FaFacebookSquare
        testid="facebook-social-icon"
        className="footer-social-icon"
      />
    </div>
  </footer>
)

export default Footer
