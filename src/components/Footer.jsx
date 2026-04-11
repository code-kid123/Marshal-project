import { Link } from "react-router-dom";

const Footer = () => {
  const whatsappUrl = "https://wa.me/2348001234567?text=Hi%20LuxeBake%2C%20I%27d%20love%20to%20book%20a%20custom%20cake%20consultation!";

  return (
    <footer className="border-t border-white/10 bg-white/5 px-6 py-10 backdrop-blur-xl text-white shadow-inner shadow-black/30 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-4">
        <div className="space-y-3">
          <h4 className="text-lg font-black tracking-wider text-[#d4af37]">LuxeBake Studio</h4>
          <p className="text-sm text-gray-300">
            14 Victoria Island Ave, Lekki Phase 1, Lagos
            <br />
            Mon–Sat 9am – 7pm
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4af37] bg-gradient-to-r from-[#3b6f35] via-[#25d366] to-[#a68614] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white shadow-[0_0_16px_rgba(212,175,55,0.6)] transition hover:scale-105"
          >
            <span>Chat on WhatsApp</span>
            <span>🟢</span>
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-200">
            <li>
              <Link to="/" className="transition hover:text-[#d4af37]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-[#d4af37]">
                About
              </Link>
            </li>
            <li>
              <Link to="/products" className="transition hover:text-[#d4af37]">
                Products
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition hover:text-[#d4af37]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Contact</h4>
          <p className="mt-3 text-sm text-gray-200">
            Email: <a href="mailto:hello@luxebake.ng" className="hover:text-[#d4af37]">hello@luxebake.ng</a>
            <br />
            Phone: <a href="tel:+2348001234567" className="hover:text-[#d4af37]">+234 800 123 4567</a>
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Social</h4>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-[#d4af37]">
              Instagram
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="transition hover:text-[#d4af37]">
              TikTok
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition hover:text-[#d4af37]">
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} LuxeBake. Crafted for Lagos’ most discerning patisserie connoisseurs.
      </div>
    </footer>
  );
};

export default Footer;
