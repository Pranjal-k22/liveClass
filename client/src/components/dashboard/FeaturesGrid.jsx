import React from "react";
import { APP_CONFIG } from "../../utils/constants";
import { FaComments, FaShieldAlt, FaUsers, FaVideo } from "react-icons/fa";

const iconMap = {
  FaVideo: FaVideo,
  FaComments: FaComments,
  FaShieldAlt: FaShieldAlt,
  FaUsers: FaUsers,
};

const FeaturesGrid = () => {
  const features = APP_CONFIG.FEATURES.slice(0, 4);
  return (
    <div className="mt-16 mb-12 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {features.map((feature, index) => {
        const IconComponent = iconMap[feature.icon];
        const colors = {
          blue: 'bg-gradient-primary',
          green: 'bg-primary-500',
          purple: 'bg-accent-500',
          indigo: 'bg-accent-400',
        };
        
        return (
          <div
            key={index}
            className="feature-card animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`feature-icon ${colors[feature.color] || 'bg-gradient-primary'} mb-4`}>
              {IconComponent && <IconComponent className="w-5 h-5 text-white" />}
            </div>
            <h4 className="font-bold text-gray-900 mb-2">
              {feature.title}
            </h4>
            <p className="text-sm text-gray-600">{feature.shortDescription}</p>
          </div>
        );
      })}
    </div>
  );
};

export default FeaturesGrid;
