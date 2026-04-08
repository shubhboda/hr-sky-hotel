import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, User, LogOut } from 'lucide-react';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Group Hotels', path: '/group' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled ? 'py-4' : 'py-10'
      }`}
    >
      <div className={`container mx-auto px-6 transition-all duration-700 ${
        isScrolled ? 'max-w-5xl' : 'max-w-full'
      }`}>
        <div className={`flex justify-between items-center transition-all duration-700 px-8 ${
          isScrolled 
            ? 'bg-primary/80 backdrop-blur-xl py-3 rounded-full border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' 
            : 'bg-transparent'
        }`}>
          <Link to="/" className="text-2xl font-serif tracking-[0.3em] text-secondary font-bold group">
            HR SKY <span className="group-hover:italic transition-all text-india-saffron">GROUP</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all hover:text-secondary relative group/nav ${
                  location.pathname === link.path ? 'text-secondary' : 'text-accent/60'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-full h-px bg-secondary transition-transform duration-500 origin-left ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                }`}></span>
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-6">
                <Link to="/booking" className="btn-luxury py-2 px-6 text-[10px]">
                  Book Now
                </Link>
                <button onClick={logout} className="text-accent/40 hover:text-secondary transition-colors">
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button onClick={login} className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] font-bold text-secondary border border-secondary/30 px-6 py-2 hover:bg-secondary hover:text-primary transition-all rounded-full">
                <User size={14} />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-secondary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-primary/98 backdrop-blur-xl border-t border-white/10 py-8 px-6 flex flex-col space-y-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg uppercase tracking-widest ${
                  location.pathname === link.path ? 'text-secondary' : 'text-accent/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/booking" onClick={() => setIsOpen(false)} className="btn-luxury text-center">
                  Book Now
                </Link>
                <button onClick={logout} className="text-accent/60 flex items-center space-x-2">
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button onClick={login} className="btn-outline-luxury">
                Login
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
