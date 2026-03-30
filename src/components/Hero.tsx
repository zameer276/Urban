import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function Hero() {
  const whatsappLink = "https://wa.me/919541544241?text=Hi%20UrbanMakeover%20Saloon,%20I%20want%20to%20book%20an%20appointment";

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Salon"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-transparent to-luxury-black"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4 block">
            Premium Salon Experience
          </span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-tight">
            Transform Your Look with <span className="gold-text-gradient">UrbanMakeover</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
            Premium salon services for modern lifestyle. Elevate your grooming standards with our expert stylists.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#booking"
              className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-luxury-black px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all transform hover:scale-105 shadow-lg shadow-gold/20"
            >
              Book Appointment
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto border border-gold text-gold hover:bg-gold hover:text-luxury-black px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gold/50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent mx-auto"></div>
      </motion.div>
    </section>
  );
}
