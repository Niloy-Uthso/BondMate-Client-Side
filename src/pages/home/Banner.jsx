import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="w-full bg-gradient-to-br from-[#ffe6e6] to-[#fff] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Text Content */}
        <div className="text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Begin Your Journey to <span className="text-red-600">Forever</span>
          </h1>
          <p className="text-gray-600 text-lg">
            BondMate connects you with compatible life partners based on trust, preferences, and tradition.
          </p>
          <Link to="/biodatas">
            <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition">
              Find Your Perfect Match
            </button>
          </Link>
        </div>

        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <img 
            src="https://i.ibb.co/5hVzyzDW/istockphoto-2168707868-612x612.webp" 
            alt="Happy Couple" 
            className="w-full max-w-md md:max-w-lg object-cover drop-shadow-xl rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
