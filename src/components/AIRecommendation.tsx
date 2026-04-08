import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getRoomRecommendation } from '../services/gemini';
import { Room } from '../types';
import { formatCurrency } from '../lib/utils';

interface AIRecommendationProps {
  rooms: Room[];
}

const AIRecommendation: React.FC<AIRecommendationProps> = ({ rooms }) => {
  const [preferences, setPreferences] = useState('');
  const [recommendation, setRecommendation] = useState<{ roomId: string; reasoning: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preferences.trim()) return;

    setIsLoading(true);
    try {
      const result = await getRoomRecommendation(preferences, rooms);
      setRecommendation({
        roomId: result.recommendedRoomId,
        reasoning: result.reasoning
      });
    } catch (error) {
      console.error('Recommendation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const recommendedRoom = rooms.find(r => r.id === recommendation?.roomId);

  return (
    <section className="py-32 bg-background-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mx-auto mb-6 border border-secondary/20"
            >
              <Sparkles size={32} />
            </motion.div>
            <h2 className="text-5xl font-serif text-white mb-4">AI Concierge</h2>
            <p className="text-accent/40 font-light tracking-widest uppercase text-xs">Personalized Luxury at Your Command</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Chat Input Area */}
            <div className="lg:col-span-3 glass p-10 rounded-[2rem] relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-primary px-6 py-1 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase">
                Direct Line
              </div>
              
              <form onSubmit={handleRecommend} className="space-y-6">
                <div className="relative">
                  <textarea
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    placeholder="Describe your ideal stay... (e.g., 'A romantic getaway with panoramic views and a private pool')"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-8 text-white placeholder:text-accent/20 focus:outline-none focus:border-secondary/50 transition-all min-h-[200px] resize-none font-light leading-relaxed"
                  />
                  <div className="absolute bottom-6 right-6 flex items-center space-x-4">
                    <span className="text-[10px] text-accent/20 uppercase tracking-widest">Press Enter to Send</span>
                    <button
                      type="submit"
                      disabled={isLoading || !preferences.trim()}
                      className="w-12 h-12 bg-secondary text-primary rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                    >
                      {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Recommendation Result Area */}
            <div className="lg:col-span-2 h-full">
              <AnimatePresence mode="wait">
                {recommendation && recommendedRoom ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full flex flex-col"
                  >
                    <div className="glass rounded-[2rem] overflow-hidden flex-grow flex flex-col">
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={recommendedRoom.images[0]}
                          alt={recommendedRoom.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent"></div>
                        <div className="absolute bottom-4 left-6">
                          <span className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold">Recommended Suite</span>
                          <h3 className="text-xl font-serif text-white">{recommendedRoom.name}</h3>
                        </div>
                      </div>
                      
                      <div className="p-8 flex-grow flex flex-col">
                        <div className="flex-grow">
                          <p className="text-accent/70 font-light text-sm leading-relaxed italic mb-6">
                            "{recommendation.reasoning}"
                          </p>
                        </div>
                        
                        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-accent/30 uppercase tracking-widest">Starting from</span>
                            <span className="text-xl font-serif text-secondary">{formatCurrency(recommendedRoom.price)}</span>
                          </div>
                          <Link to="/booking" className="btn-luxury py-2 px-6 text-[10px]">
                            Book Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full glass rounded-[2rem] border-dashed border-white/10 flex flex-col items-center justify-center p-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full border border-white/5 flex items-center justify-center text-accent/10 mb-6">
                      <Sparkles size={32} />
                    </div>
                    <p className="text-accent/20 font-light text-sm uppercase tracking-[0.2em]">
                      Waiting for your <br /> preferences...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
    </section>
  );
};

export default AIRecommendation;
