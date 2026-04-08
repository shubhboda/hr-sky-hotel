import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background-dark pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Brand Name */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 text-[20vw] font-serif text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        HR SKY GROUP
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="space-y-8">
            <Link to="/" className="text-4xl font-serif tracking-[0.3em] text-secondary font-bold block">
              HR SKY <span className="text-india-saffron">GROUP</span>
            </Link>
            <p className="text-accent/40 font-light leading-relaxed text-sm tracking-wide">
              Redefining the essence of luxury hospitality. 
              A sanctuary where time stands still and excellence is the only standard.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-accent/30 hover:text-secondary transition-all transform hover:-translate-y-1">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-10">The Collection</h4>
            <ul className="space-y-5">
              {['Home', 'Group Hotels', 'Rooms', 'About', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : item === 'Group Hotels' ? '/group' : `/${item.toLowerCase()}`} className="text-accent/50 hover:text-secondary transition-all font-light text-sm tracking-widest group flex items-center">
                    <span className="w-0 group-hover:w-4 h-px bg-secondary mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-10">Concierge</h4>
            <ul className="space-y-8">
              <li className="flex items-start space-x-4 group">
                <MapPin className="text-secondary/50 group-hover:text-secondary transition-colors shrink-0" size={18} />
                <span className="text-accent/50 font-light text-sm leading-relaxed">123 Luxury Avenue, Sky District, <br />Mumbai, India</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <Phone className="text-secondary/50 group-hover:text-secondary transition-colors shrink-0" size={18} />
                <span className="text-accent/50 font-light text-sm">+91 22 1234 5678</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <Mail className="text-secondary/50 group-hover:text-secondary transition-colors shrink-0" size={18} />
                <span className="text-accent/50 font-light text-sm">concierge@hrsky.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-secondary uppercase tracking-[0.4em] text-[10px] font-bold mb-10">Stay Informed</h4>
            <p className="text-accent/40 font-light mb-8 text-sm leading-relaxed">Join our inner circle for exclusive previews and seasonal offerings.</p>
            <form className="relative group">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-secondary transition-all placeholder:text-accent/20 text-sm font-light"
              />
              <button className="absolute right-0 bottom-4 text-secondary hover:translate-x-1 transition-transform">
                <Mail size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-accent/20 text-[10px] uppercase tracking-[0.3em] font-medium">
            © {new Date().getFullYear()} HR SKY Luxury Hotels & Resorts
          </p>
          <div className="flex space-x-10">
            <a href="#" className="text-accent/20 text-[10px] uppercase tracking-[0.3em] hover:text-secondary transition-colors">Privacy</a>
            <a href="#" className="text-accent/20 text-[10px] uppercase tracking-[0.3em] hover:text-secondary transition-colors">Terms</a>
            <a href="#" className="text-accent/20 text-[10px] uppercase tracking-[0.3em] hover:text-secondary transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
