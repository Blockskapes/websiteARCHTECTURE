
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const SocialIcon = ({ href, children }: { href: string, children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-all duration-300 transform hover:scale-110">
        {children}
    </a>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email address is required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    console.log('Newsletter subscription for:', email);
    // Here you would typically send the email to your backend service
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if(error) setError('');
    if(submitted) setSubmitted(false);
  }

  return (
    <footer className="bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-1">
            <Logo />
            <p className="font-lora text-base mt-4">Design Beyond Boundaries. Crafting architecture that blends innovation, sustainability, and timeless aesthetics.</p>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-montserrat text-base font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-base">
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-emerald-500 transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-emerald-500 transition-colors">Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-emerald-500 transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-montserrat text-base font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-4">Contact</h4>
            <ul className="space-y-2 text-base font-lora">
              <li>📍 Ashram Delhi</li>
              <li>📧 blockskapestudio@gmail.com</li>
              <li>📞 +91 8851107498 (Rishabh)</li>
              <li>📞 +91 8802963566 (Praveen)</li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-montserrat text-base font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 mb-4">Stay Inspired</h4>
            <p className="text-base mb-3">Subscribe for design insights and project updates.</p>
            <form onSubmit={handleNewsletterSubmit} noValidate>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  value={email}
                  onChange={handleEmailChange}
                  // FIX: Corrected the border color logic to only show red border on error.
                  className={`w-full px-4 py-2 text-base bg-white dark:bg-slate-800 border ${error ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-l-md focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />
                <button type="submit" className="bg-emerald-500 text-white px-4 py-2 rounded-r-md hover:bg-emerald-600 transition-colors font-semibold">
                  →
                </button>
              </div>
               {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
               {submitted && <p className="text-emerald-600 dark:text-emerald-400 text-sm mt-1">Thank you for subscribing!</p>}
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-slate-500">&copy; {new Date().getFullYear()} BLOCK-SKAPE STUDIO. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* FIX: The SocialIcon component requires a 'children' prop. The SVG icons are now correctly passed as children to each SocialIcon component. */}
            <SocialIcon href="#">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </SocialIcon>
            <SocialIcon href="#">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </SocialIcon>
            <SocialIcon href="#">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"></path><path d="M7 10.4h1.5v7.2H7zM14.25 10.4h1.5v7.2h-1.5zM10.65 14h2.7v3.6h-2.7z"></path></svg>
            </SocialIcon>
            <SocialIcon href="#">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.62 3.243c.43 1.9 .22 4.342 1.43 5.443C13.26 9.786 15.65 10 16.5 12c.85 2-.25 5-2.5 5-1.41 0-2.5-1.12-2.5-2.5 0-2.07 2.29-2.5 2.29-2.5s-2.07-.43-2.5-2.5c-.43-2.07.22-4.787 2.22-4.787 2 0 2.22 2.5 2.22 2.5"></path><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"></path></svg>
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;