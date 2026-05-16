import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '../utils/constants';
import { FaVideo, FaSignOutAlt } from 'react-icons/fa';

const Header = () => {
    const {isAuthenticated,user,logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.HOME , {replace:true})
    }

  return (
    <header className='fixed top-0 left-0 right-0 backdrop-blur-md bg-glass-100 border-b border-white/20 shadow-glass z-50'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-16'>
                    {/* Logo */}
                    <Link
                     to={'/'}
                     className='flex items-center space-x-3 hover:opacity-80 transition-opacity'
                    >
                    <div className='w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-lg'>
                        <FaVideo className='w-6 h-6 text-white'/>
                    </div>
                    <h1 className='text-xl font-bold bg-gradient-primary bg-clip-text text-transparent hidden sm:block'>
                        {APP_CONFIG.APP_NAME}
                    </h1>
                    </Link>

                    {/* Navigation */}
                    <nav className='flex items-center space-x-4'>
                        {isAuthenticated ? (
                            <>
                             <Link to={ROUTES.DASHBOARD} className='text-primary-700 hover:text-accent-600 font-medium transition-colors'>
                                 Dashboard
                             </Link>
                             
                             {/* User Profile */}
                             <div className='flex items-center space-x-2 px-4 py-2 glass-card border border-white/20'>
                                <div className='w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white'>
                                    <span className='text-xs font-bold'>
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <span className='text-gray-700 font-medium text-sm hidden sm:inline'>
                                    {user?.name}
                                </span>
                             </div>
                             
                             {/* Logout Button */}
                             <button
                              onClick={handleLogout}
                              className='px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 transition-all hover:scale-105 flex items-center gap-2'
                             >
                                <FaSignOutAlt className='w-4 h-4'/>
                                Logout
                             </button>
                            </>
                        ): (
                            <>
                            <Link to={ROUTES.LOGIN} className='text-primary-700 hover:text-accent-600 font-medium transition-colors'>
                                Sign In
                            </Link>
                            <Link
                             to={ROUTES.REGISTER}
                              className='glass-button-primary text-sm'
                             >
                                Sign Up
                             </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
    </header>
  )
}

export default Header