import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'ClearClaim AI', path: '/clearclaim' },
    { name: 'Specialties', path: '/specialties' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Compliance', path: '/compliance' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-2xl bg-[#0A1628]/80 border-b border-white/10"
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center" data-testid="logo-link">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-black text-white tracking-tight"
            >
              Midasis <span className="text-[#0D8C8C]">Healthcare</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8" data-testid="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#0D8C8C]'
                    : 'text-[#9BAECA] hover:text-[#0D8C8C]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact" data-testid="get-free-audit-button">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#0D8C8C] text-white hover:bg-[#0A7272] transition-colors rounded-none px-6 py-3 font-semibold"
              >
                Get Free Audit
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden py-4 border-t border-white/10"
            data-testid="mobile-menu"
          >
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#0D8C8C]'
                      : 'text-[#9BAECA] hover:text-[#0D8C8C]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-[#0D8C8C] text-white hover:bg-[#0A7272] transition-colors rounded-none px-6 py-3 font-semibold">
                  Get Free Audit
                </button>
              </Link>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;