
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-black border-t border-amber-400/30 shadow-inner mt-12">
            <div className="container mx-auto px-6 py-8 text-center text-gray-400">
                <p>Open from Monday to Friday, 7am – 4pm | (+254) 716136578</p>
                <p>&copy; {new Date().getFullYear()} Mahatma Agency. All rights reserved.</p>
                 <div className="flex justify-center space-x-4 mt-4">
                    <a href="#" className="hover:text-amber-400 transition-colors">Facebook</a>
                    <span>|</span>
                    <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
                    <span>|</span>
                    <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;