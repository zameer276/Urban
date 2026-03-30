import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function About() {
  const features = [
    '10+ Years of Experience',
    'Certified Professional Stylists',
    'Premium Global Products',
    'Hygienic & Safe Environment',
    'Personalized Consultations',
    'Luxury Ambiance'
  ];

  return (
    <section id="about" className="py-24 px-6 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-gold/20">
            <img
              src="https://images.unsplash.com/photo-1527799822344-429dfa637414?auto=format&fit=crop&q=80&w=1000"
              alt="Salon Interior"
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -top-6 -left-6 w-48 h-48 bg-gold-dark/10 rounded-full blur-3xl -z-10"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-widest text-sm font-bold mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Redefining Luxury in <span className="gold-text-gradient">Grooming</span></h2>
          <p className="text-gray-400 mb-8 leading-relaxed text-lg">
            UrbanMakeover Saloon was founded with a single mission: to provide world-class grooming and beauty services that empower our clients to look and feel their absolute best. We combine traditional techniques with modern innovation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <CheckCircle2 size={20} className="text-gold" />
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>

          <a
            href="#booking"
            className="inline-block bg-gold hover:bg-gold-dark text-luxury-black px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
}
