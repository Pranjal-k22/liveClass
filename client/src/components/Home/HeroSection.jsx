import React from "react";
import { useAuth } from "../../context/AuthContext";
import { FaArrowRight, FaCheckCircle, FaRocket } from "react-icons/fa";
import { APP_CONFIG, ROUTES } from "../../utils/constants";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  return (
    <section className="hero-section">
      {/* Animated Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 blob blob-green" style={{ animationDelay: '0s' }}></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 blob blob-teal" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 blob blob-green" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 glass-card mb-8 backdrop-blur-md bg-glass-100 border border-white/20">
          <FaRocket className="w-4 h-4 mr-2 text-accent-600" />
          <span className="text-accent-700 text-sm font-semibold">{APP_CONFIG.HOME_CONTENT.HERO.BADGE_TEXT}</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-in-up">
          {APP_CONFIG.HOME_CONTENT.HERO.HEADING}
          <span className="block bg-gradient-primary bg-clip-text text-transparent">
            {APP_CONFIG.HOME_CONTENT.HERO.HEADING_HIGHLIGHT}
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
          {APP_CONFIG.HOME_CONTENT.HERO.SUBHEADING}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
          {isAuthenticated ? (
            <Link
              to={ROUTES.DASHBOARD}
              className="glass-button-primary"
            >
              {APP_CONFIG.HOME_CONTENT.HERO.CTA_AUTHENTICATED}
              <FaArrowRight className="inline ml-2"/>
            </Link>
          ) : (
            <>
              <Link
                to={ROUTES.REGISTER}
                className="glass-button-primary"
              >
                {APP_CONFIG.HOME_CONTENT.HERO.CTA_PRIMARY}
                <FaArrowRight className="inline ml-2"/>
              </Link>

              <Link
                to={ROUTES.LOGIN}
                className="glass-button-secondary"
              >
                {APP_CONFIG.HOME_CONTENT.HERO.CTA_SECONDARY}
              </Link>
            </>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-gray-600 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          {APP_CONFIG.TRUST_INDICATORS.map((indicator, index) => (
            <div key={index} className="flex items-center hover:text-accent-600 transition-colors">
              <FaCheckCircle className="w-5 h-5 text-accent-500 mr-2" />
              <span className="font-medium">{indicator}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

export default HeroSection;
