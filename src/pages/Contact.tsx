import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-24 bg-background-dark min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-serif text-white mb-6"
          >
            Get in Touch
          </motion.h1>
          <p className="text-accent/60 max-w-2xl mx-auto font-light">
            Our concierge team is at your service 24/7. 
            Reach out to us for any inquiries or special requests.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Our Sanctuary</h4>
                  <p className="text-accent/60 font-light leading-relaxed">
                    123 Luxury Avenue, Sky District, <br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Reservations</h4>
                  <p className="text-accent/60 font-light leading-relaxed">
                    +971 4 123 4567 <br />
                    +971 4 123 4568
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-serif text-xl mb-2">Inquiries</h4>
                  <p className="text-accent/60 font-light leading-relaxed">
                    concierge@hrsky.com <br />
                    events@hrsky.com
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-80 rounded-3xl overflow-hidden border border-white/10 grayscale contrast-125">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop"
                alt="Map"
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass px-8 py-4 rounded-full text-secondary uppercase tracking-widest text-xs font-bold">
                  Interactive Map
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-12 rounded-3xl"
          >
            <h3 className="text-3xl font-serif text-white mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-accent/40 text-xs uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-accent/40 text-xs uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-accent/40 text-xs uppercase tracking-widest">Subject</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-accent/40 text-xs uppercase tracking-widest">Message</label>
                <textarea
                  rows={6}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors resize-none"
                />
              </div>
              <button className="btn-luxury w-full py-4 flex items-center justify-center space-x-3">
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
