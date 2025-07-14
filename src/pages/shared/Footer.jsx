import { Link } from "react-router";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-gray-100 text-gray-700 pt-10 pb-6 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link
              to="/"
              onClick={handleScrollTop}
              className="flex items-center gap-2 font-bold text-xl text-red-600 mb-3"
            >
              <img
                src="https://i.ibb.co/pv2LMGLX/Untitled-design.png"
                alt="BondMate"
                className="h-8 w-8 object-cover"
              />
              BondMate
            </Link>
            <p className="text-sm">
              BondMate is your trusted platform for meaningful connections and lifelong companionship. Let your story begin here.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" onClick={handleScrollTop}>Home</Link></li>
              <li><Link to="/biodatas" onClick={handleScrollTop}>Biodatas</Link></li>
              <li><Link to="/about" onClick={handleScrollTop}>About Us</Link></li>
              <li><Link to="/contact" onClick={handleScrollTop}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" onClick={handleScrollTop}>Privacy Policy</Link></li>
              <li><Link to="/terms" onClick={handleScrollTop}>Terms & Conditions</Link></li>
              <li><Link to="/faq" onClick={handleScrollTop}>FAQ</Link></li>
              <li><Link to="/support" onClick={handleScrollTop}>Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
            <div className="flex space-x-4 text-xl text-red-600">
              <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebook /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 border-t border-gray-300 pt-4">
          © {new Date().getFullYear()} BondMate. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
