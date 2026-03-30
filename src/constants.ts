export interface Service {
  id: string;
  title: string;
  price: string;
  description: string;
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: 'haircut',
    title: 'Haircut & Styling',
    price: 'From $45',
    description: 'Precision cuts and expert styling tailored to your face shape and lifestyle.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'facial',
    title: 'Facial & Skincare',
    price: 'From $75',
    description: 'Rejuvenating treatments using premium products for a glowing, healthy complexion.',
    image: 'https://images.unsplash.com/photo-1570172619380-4197bfd13f37?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bridal',
    title: 'Bridal Makeup',
    price: 'From $150',
    description: 'Exquisite makeup services to make you look stunning on your special day.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'grooming',
    title: 'Beard Grooming',
    price: 'From $30',
    description: 'Professional beard shaping and hot towel shaves for the modern gentleman.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    text: 'The best makeover I\'ve ever had! The staff is incredibly professional and the ambiance is pure luxury.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    text: 'UrbanMakeover is my go-to for hair styling. They really understand modern trends.',
    rating: 5
  },
  {
    name: 'Emma Williams',
    text: 'Fantastic bridal makeup service. I felt like a queen on my wedding day!',
    rating: 5
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800'
];
