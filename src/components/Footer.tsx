export function Footer() {
  return (
    <footer className="py-12 px-6 bg-luxury-black border-t border-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <a href="#" className="text-2xl font-serif font-bold gold-text-gradient tracking-wider">
            URBANMAKEOVER
          </a>
          <p className="text-gray-500 text-sm mt-2">© 2026 UrbanMakeover Saloon. All rights reserved.</p>
        </div>

        <div className="flex gap-8 text-sm uppercase tracking-widest text-gray-400">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
