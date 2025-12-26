import { Link } from "react-router-dom";
import { Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-primary-foreground/20 pb-10 mb-10">
          {/* Column 1 - About */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold tracking-tight font-serif mb-4">STACKZ</h2>
            <p className="text-sm lg:text-base leading-relaxed text-primary-foreground/80">
              We provide high-quality content to help you stay informed and grow your business.
            </p>
          </div>

          {/* Column 2 - Press */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-serif">Press</h3>
            <ul className="space-y-3 text-sm lg:text-base">
              {["Events", "News", "Awards", "Testimonials"].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-serif">Support</h3>
            <ul className="space-y-3 text-sm lg:text-base">
              {["FAQ", "Privacy Policy", "Terms of Use"].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-primary-foreground/80 hover:text-secondary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-serif">Contact</h3>
            <ul className="space-y-3 text-sm lg:text-base">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <a
                  href="mailto:info@stackz.com"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  info@stackz.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <a
                  href="tel:+2341234567890"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  +234 123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground/80">Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-primary-foreground/70">© 2025 Stackz. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="#"
              aria-label="Twitter"
              className="text-primary-foreground/70 hover:text-secondary transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-primary-foreground/70 hover:text-secondary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-primary-foreground/70 hover:text-secondary transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;