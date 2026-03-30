import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Scissors } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  service: z.string().min(1, 'Please select a service'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
});

type BookingData = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<BookingData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingData) => {
    const message = `Hi UrbanMakeover Saloon, I want to book an appointment:
Name: ${data.name}
Phone: ${data.phone}
Service: ${data.service}
Date: ${data.date}
Time: ${data.time}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919541544241?text=${encodedMessage}`;
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    window.open(whatsappUrl, '_blank');
    reset();
    alert('Booking request sent! Redirecting to WhatsApp for confirmation.');
  };

  return (
    <section id="booking" className="py-24 px-6 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold-dark rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Book Your <span className="gold-text-gradient">Makeover</span></h2>
          <p className="text-gray-400">Reserve your spot today and get 20% OFF on your first visit.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-zinc-900 p-8 md:p-12 rounded-3xl border border-gold/20 shadow-2xl shadow-gold/5"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                  <User size={16} /> Full Name
                </label>
                <input
                  {...register('name')}
                  className="w-full bg-luxury-black border border-zinc-800 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                  <Phone size={16} /> Phone Number
                </label>
                <input
                  {...register('phone')}
                  className="w-full bg-luxury-black border border-zinc-800 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all"
                  placeholder="+91 95415 44241"
                />
                {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
              </div>

              {/* Service */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                  <Scissors size={16} /> Select Service
                </label>
                <select
                  {...register('service')}
                  className="w-full bg-luxury-black border border-zinc-800 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all appearance-none"
                >
                  <option value="">Choose a service</option>
                  <option value="Haircut & Styling">Haircut & Styling</option>
                  <option value="Facial & Skincare">Facial & Skincare</option>
                  <option value="Bridal Makeup">Bridal Makeup</option>
                  <option value="Beard Grooming">Beard Grooming</option>
                </select>
                {errors.service && <p className="text-red-500 text-xs">{errors.service.message}</p>}
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                  <Calendar size={16} /> Preferred Date
                </label>
                <input
                  type="date"
                  {...register('date')}
                  className="w-full bg-luxury-black border border-zinc-800 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all"
                />
                {errors.date && <p className="text-red-500 text-xs">{errors.date.message}</p>}
              </div>

              {/* Time */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
                  <Clock size={16} /> Preferred Time
                </label>
                <input
                  type="time"
                  {...register('time')}
                  className="w-full bg-luxury-black border border-zinc-800 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all"
                />
                {errors.time && <p className="text-red-500 text-xs">{errors.time.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full gold-gradient text-luxury-black font-bold py-4 rounded-xl uppercase tracking-widest hover:opacity-90 transition-all transform active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : 'Confirm Booking via WhatsApp'}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
