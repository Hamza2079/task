import { Link } from "react-router-dom";
import { Heart, Mail, Globe, Share2, Play, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Shop: ["New Arrivals", "Best Sellers", "Sale", "All Products"],
  Help: ["Contact Us", "FAQ", "Shipping Info", "Returns"],
  Company: ["About Us", "Careers", "Press", "Privacy Policy"],
};

const socials = [
  { icon: Globe, label: "Instagram", href: "#" },
  { icon: Share2, label: "Facebook", href: "#" },
  { icon: Play, label: "YouTube", href: "#" },
];


export default function Footer() {
  return (
    <footer className="bg-gray-950 dark:bg-[#0A0A0A] text-gray-400">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand column — spans 2 cols on large */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <span className="text-2xl font-bold text-white tracking-tight">Shopy</span>
              <p className="mt-3 text-sm leading-relaxed max-w-xs">
                Premium destination for fashion, accessories &amp; electronics.
                Curated quality — delivered to your door.
              </p>
            </div>

            {/* Contact snippets */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>123 Market St, San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span>hello@shopy.com</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary hover:text-white flex items-center justify-center transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-4">
                {heading}
              </h3>
              <ul className="space-y-2.5">
                {links.map((item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="text-sm hover:text-white transition-colors duration-150"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter row */}
        <div className="mt-10 py-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">Stay in the loop</p>
              <p className="text-xs mt-0.5">Get exclusive deals &amp; new drops first.</p>
            </div>
            <div className="flex w-full sm:w-auto min-w-[300px]">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 text-sm bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-l-lg outline-none focus:border-primary transition-colors"
              />
              <button
                className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-r-lg hover:bg-primary-dark transition-colors cursor-pointer whitespace-nowrap"
                type="button"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>&copy; {new Date().getFullYear()} Shopy. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/" className="hover:text-white transition-colors">Cookies</Link>
          </div>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by Shopy
          </p>
        </div>
      </div>
    </footer>
  );
}
