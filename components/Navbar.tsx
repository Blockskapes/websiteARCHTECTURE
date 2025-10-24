
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';


const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
);

const NavLinks = ({ onClick }: { onClick?: () => void }) => {
    const linkStyle = "font-montserrat uppercase tracking-wider text-base font-bold transition-colors duration-300";
    const activeLink = "text-emerald-500 dark:text-emerald-400";
    const inactiveLink = "text-slate-900 dark:text-slate-100 hover:text-emerald-500 dark:hover:text-emerald-400";
    
    return (
        <>
            <NavLink to="/" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>Home</NavLink>
            <NavLink to="/about" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>About</NavLink>
            <NavLink to="/services" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>Services</NavLink>
            <NavLink to="/portfolio" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>Portfolio</NavLink>
            <NavLink to="/blog" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>Blog</NavLink>
            <NavLink to="/contact" onClick={onClick} className={({ isActive }) => `${linkStyle} ${isActive ? activeLink : inactiveLink}`}>Contact</NavLink>
        </>
    );
}

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 transition-colors duration-300 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg shadow-md">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <NavLink to="/">
                    <Logo />
                </NavLink>

                <div className="flex items-center space-x-8">
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLinks />
                    </div>
                    
                     <button onClick={toggleTheme} aria-label="Toggle dark mode" className="p-2 rounded-full text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-300">
                        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                    </button>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800 dark:text-white">
                            {isOpen ? <XIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </nav>
            {/* Mobile Menu */}
            <AnimatePresence>
            {isOpen && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm absolute w-full shadow-lg"
                >
                    <div className="flex flex-col items-center space-y-6 py-8">
                        <NavLinks onClick={closeMenu} />
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;