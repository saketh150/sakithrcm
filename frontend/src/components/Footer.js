import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, FileBadge2, Award } from 'lucide-react';

const Footer = () => {
  const complianceBadges = [
    { icon: ShieldCheck, text: 'HIPAA Compliant' },
    { icon: Lock, text: 'ISO 27001:2022' },
    { icon: Award, text: 'ISO 9001:2015' },
    { icon: FileBadge2, text: 'CPC Certified' },
  ];

  return (
    <footer className="py-20 bg-[#070e1a] border-t border-white/10" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-black text-white mb-4">
              Midasis <span className="text-[#0D8C8C]">Healthcare</span>
            </h3>
            <p className="text-[#9BAECA] text-sm leading-relaxed mb-4">
              AI-augmented Revenue Cycle Management for US physician practices.
            </p>
            <div className="space-y-2 text-sm text-[#9BAECA]">
              <p className="font-semibold text-white">US Entity</p>
              <p>Midasis Healthcare LLC</p>
              <p>Delaware, United States</p>
            </div>
          </div>

          {/* India Operations */}
          <div>
            <h4 className="text-white font-semibold mb-4">India Operations</h4>
            <div className="space-y-2 text-sm text-[#9BAECA]">
              <p>Midasis Healthcare Pvt. Ltd.</p>
              <p>Hyderabad, Telangana</p>
              <p>India</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                to="/services"
                className="text-sm text-[#9BAECA] hover:text-[#0D8C8C] transition-colors"
                data-testid="footer-link-services"
              >
                Services
              </Link>
              <Link
                to="/clearclaim"
                className="text-sm text-[#9BAECA] hover:text-[#0D8C8C] transition-colors"
                data-testid="footer-link-clearclaim"
              >
                ClearClaim Intelligence
              </Link>
              <Link
                to="/pricing"
                className="text-sm text-[#9BAECA] hover:text-[#0D8C8C] transition-colors"
                data-testid="footer-link-pricing"
              >
                Pricing
              </Link>
              <Link
                to="/about"
                className="text-sm text-[#9BAECA] hover:text-[#0D8C8C] transition-colors"
                data-testid="footer-link-about"
              >
                About Us
              </Link>
              <Link
                to="/blog"
                className="text-sm text-[#9BAECA] hover:text-[#0D8C8C] transition-colors"
                data-testid="footer-link-blog"
              >
                Blog
              </Link>
            </nav>
          </div>

          {/* Compliance Badges */}
          <div>
            <h4 className="text-white font-semibold mb-4">Compliance</h4>
            <div className="space-y-3">
              {complianceBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-2 backdrop-blur-xl bg-[#11213A]/60 border border-white/10 rounded-none px-3 py-2"
                  data-testid={`compliance-badge-${idx}`}
                >
                  <badge.icon className="w-4 h-4 text-[#0D8C8C]" />
                  <span className="text-xs text-[#9BAECA] font-medium">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-[#5C7392]">
          <p>© 2025 Midasis Healthcare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;