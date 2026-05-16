import React from 'react'
import { APP_CONFIG } from '../../utils/constants'
import { FaWave } from 'react-icons/fa'

const WelcomeSection = ({userName}) => {
  return (
    <div className='glass-card p-8 mb-12 text-center animate-slide-in-down'>
        <div className='flex items-center justify-center gap-2 mb-4'>
          <FaWave className='text-3xl text-accent-500 animate-bounce'/>
        </div>
        <h2 className='text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-3'>
            {APP_CONFIG.DASHBOARD_CONTENT.WELCOME.GREETING.replace('{userName}',userName)}
        </h2>

        <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            {APP_CONFIG.DASHBOARD_CONTENT.WELCOME.DESCRIPTION}
        </p>
    </div>
  )
}

export default WelcomeSection