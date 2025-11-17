
import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
    const activeLinkStyle = {
        color: '#fbbf24', // amber-400
    };

    return (
        <header className="bg-black bg-opacity-80 backdrop-blur-md shadow-lg fixed top-0 left-0 right-0 z-50 border-b border-amber-400/30">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-white">
                        <Link to="/" className="flex items-center space-x-2">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 2a6 6 0 100 12A6 6 0 0010 2z" clipRule="evenodd" />
                                <path d="M10 4a1 1 0 011 1v4a1 1 0 11-2 0V5a1 1 0 011-1z" />
                                <path d="M10 10a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1z" />
                             </svg>
                            <span>Mahatma Agency</span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <NavLink to="/" className="text-gray-300 hover:text-amber-400 transition-colors duration-300" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Home</NavLink>
                        <NavLink to="/shop" className="text-gray-300 hover:text-amber-400 transition-colors duration-300" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Shop</NavLink>
                        <NavLink to="/ai-tools" className="text-gray-300 hover:text-amber-400 transition-colors duration-300" style={({ isActive }) => isActive ? activeLinkStyle : undefined}>AI Tools</NavLink>
                    </nav>
                     <div className="hidden md:flex items-center space-x-4">
                        <input type="text" placeholder="Search..." className="bg-gray-900 text-white px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-400" />
                        <button className="bg-amber-400 hover:bg-amber-500 text-black font-bold py-2 px-4 rounded-full transition-colors duration-300">
                           Search
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;