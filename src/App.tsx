/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { BookingForm } from './components/BookingForm';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-luxury-black selection:bg-gold selection:text-luxury-black">
      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <BookingForm />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />

      {/* SEO Keywords (Hidden) */}
      <div className="sr-only">
        <h2>Best salon near me</h2>
        <h2>Makeover salon</h2>
        <h2>Hair styling salon</h2>
        <p>UrbanMakeover Saloon offers premium hair styling, skincare, and bridal makeup services.</p>
      </div>
    </div>
  );
}
