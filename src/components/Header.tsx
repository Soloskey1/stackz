import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AuthModal from "./AuthModal";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  return (
    <header className="gradient-brand shadow-brand-medium sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight font-serif text-primary-foreground">
              STACKZ
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm lg:text-base font-medium">
            <Link
              to="/#featured"
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              Features
            </Link>

            {/* Resources Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button className="flex items-center text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                Resources
                <ChevronDown
                  className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                    resourcesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-56 rounded-lg shadow-brand-medium bg-card z-50"
                  >
                    <div className="py-2">
                      {["Documentation", "API Reference", "Tech Tutorials", "Blog", "Support"].map(
                        (item) => (
                          <Link
                            key={item}
                            to="#"
                            className="block px-4 py-3 text-sm text-card-foreground hover:bg-muted transition-colors"
                          >
                            {item}
                          </Link>
                        )
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => setAuthModalOpen(true)}
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              Sign in
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-primary-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden gradient-brand border-t border-primary-foreground/20"
          >
            <nav className="flex flex-col items-center py-8 space-y-6 text-lg font-medium">
              {["Features", "Resources", "Blog", "Support"].map((item) => (
                <Link
                  key={item}
                  to="#"
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModalOpen(true);
                }}
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
              >
                Sign in
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </header>
  );
};

export default Header;