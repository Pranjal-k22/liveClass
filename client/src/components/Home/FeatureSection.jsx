import React from 'react'
import { APP_CONFIG } from '../../utils/constants'
import { FaComments, FaShieldAlt, FaUsers, FaVideo } from 'react-icons/fa'

const iconMap = {
    FaVideo: FaVideo,
    FaComments: FaComments,
    FaShieldAlt: FaShieldAlt,
    FaUsers: FaUsers
}

const FeatureSection = () => {
  return (
    <section className='py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-primary-50/30'>
        <div className='max-w-7xl mx-auto'>
            {/* Section Header */}
            <div className='text-center mb-16 animate-slide-in-down'>
                <h2 className='text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4'>
                    {APP_CONFIG.HOME_CONTENT.FEATURES.HEADING}
                </h2>
                <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                    {APP_CONFIG.HOME_CONTENT.FEATURES.DESCRIPTION}
                </p>
            </div>

            {/* Features Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                {APP_CONFIG.FEATURES.map((feature, index) => {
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
                      className='feature-card animate-fade-in'
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className={`feature-icon ${colors[feature.color] || 'bg-gradient-primary'}`}>
                        {IconComponent && <IconComponent className='w-6 h-6 text-white'/>}
                      </div>
                      <h3 className='text-xl font-bold text-gray-900 mb-3'>
                          {feature.title}
                      </h3>
                      <p className='text-gray-600'>
                          {feature.description}
                      </p>
                    </div>
                  )
                })}
            </div>
        </div>
    </section>
  )
}

export default FeatureSection