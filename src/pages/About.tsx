import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <div className="pt-32 pb-24 bg-background-dark min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-secondary uppercase tracking-[0.4em] text-xs block">Our Heritage</span>
            <h1 className="text-6xl font-serif text-white leading-tight">
              The Story of <br />
              <span className="italic text-secondary">HR SKY</span>
            </h1>
            <p className="text-accent/60 font-light leading-relaxed text-lg">
              Founded on the principles of timeless elegance and exceptional service, 
              HR SKY was born from a vision to create a sanctuary that transcends the ordinary. 
              Located at the highest point of the city, we offer more than just a stay; 
              we offer an elevated perspective on life.
            </p>
            <p className="text-accent/60 font-light leading-relaxed">
              Our commitment to excellence is reflected in every detail, from the hand-picked 
              Italian marble in our suites to the bespoke experiences curated by our 
              world-class concierge team. At HR SKY, luxury is not just a standard; 
              it is our soul.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
                alt="Hotel Exterior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: 'Excellence', desc: 'We strive for perfection in every interaction, ensuring an unforgettable experience.' },
            { title: 'Innovation', desc: 'Blending traditional hospitality with modern technology for seamless comfort.' },
            { title: 'Privacy', desc: 'A secluded haven where your peace and security are our highest priorities.' }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="glass p-10 rounded-3xl border-secondary/10"
            >
              <h3 className="text-2xl font-serif text-secondary mb-4">{item.title}</h3>
              <p className="text-accent/60 font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
