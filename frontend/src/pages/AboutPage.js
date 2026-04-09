import { motion } from 'framer-motion';
import { Building2, Globe, Users, Target } from 'lucide-react';

const AboutPage = () => {
  const teamRoles = [
    {
      icon: Users,
      title: 'Certified Medical Coders',
      count: '50+',
      description: 'CPC, CCS-P, and specialty-certified coders with 5+ years average experience.',
    },
    {
      icon: Target,
      title: 'Revenue Cycle Specialists',
      count: '30+',
      description: 'Denial management, AR follow-up, and payment posting experts.',
    },
    {
      icon: Building2,
      title: 'Credentialing Specialists',
      count: '10+',
      description: 'CPCS-certified credentialing professionals managing provider enrollments.',
    },
    {
      icon: Globe,
      title: 'Technology Team',
      count: '15+',
      description: 'Software engineers and data scientists building ClearClaim Intelligence AI.',
    },
  ];

  return (
    <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">ABOUT US</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="about-page-title"
          >
            Built on Technology, Driven by Outcomes
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            Midasis Healthcare was founded on a simple premise: revenue cycle management should be powered by AI and automation from day one—not bolted on as an afterthought.
          </p>
        </motion.div>

        {/* Origin Story */}
        <section className="mb-20" data-testid="origin-story-section">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.pexels.com/photos/12081340/pexels-photo-12081340.jpeg"
                alt="Hospital interior"
                className="w-full h-auto shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2
                className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-6"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                Our Story
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-[#9BAECA]">
                <p>
                  We started Midasis Healthcare in 2020 after seeing firsthand how small physician practices were drowning in billing complexity. Practice managers spent more time fighting denials than growing their practices.
                </p>
                <p>
                  The traditional RCM model—offshore teams manually working claims—was broken. Practices needed AI-driven denial prevention, not just faster claim submission.
                </p>
                <p>
                  So we built ClearClaim Intelligence: an AI engine that learns from every claim and prevents denials before they happen. Today, we serve 200+ physician practices across 15 specialties, with a 96%+ first-pass acceptance rate.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Dual Entity Structure */}
        <section className="mb-20" data-testid="dual-entity-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Dual Entity Structure
            </h2>
            <p className="text-base text-[#9BAECA] max-w-3xl mx-auto">
              We operate as a US-India dual entity to combine American contracting with world-class Indian healthcare talent.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8"
            >
              <Globe className="w-12 h-12 text-[#0D8C8C] mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">US Entity: Midasis Healthcare LLC</h3>
              <div className="text-sm text-[#9BAECA] space-y-2">
                <p><strong className="text-white">Jurisdiction:</strong> Delaware, United States</p>
                <p><strong className="text-white">Role:</strong> Client contracts, HIPAA Business Associate agreements, US banking</p>
                <p><strong className="text-white">Benefit:</strong> You contract with a US entity. All legal agreements are US-enforceable.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8"
            >
              <Building2 className="w-12 h-12 text-[#0D8C8C] mb-4" />
              <h3 className="text-xl font-semibold text-white mb-3">India Operations: Midasis Healthcare Pvt. Ltd.</h3>
              <div className="text-sm text-[#9BAECA] space-y-2">
                <p><strong className="text-white">Location:</strong> Hyderabad, Telangana, India</p>
                <p><strong className="text-white">Role:</strong> RCM delivery center, technology development, 24/5 operations</p>
                <p><strong className="text-white">Benefit:</strong> You get ISO-certified operations at 60% lower cost than US-based RCM.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Team Overview */}
        <section data-testid="team-overview-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Our Team
            </h2>
            <p className="text-base text-[#9BAECA] max-w-3xl mx-auto">
              115+ certified professionals dedicated to maximizing your revenue.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamRoles.map((role, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 text-center"
                data-testid={`team-role-${idx}`}
              >
                <role.icon className="w-10 h-10 text-[#0D8C8C] mx-auto mb-4" />
                <div
                  className="text-3xl font-black text-white mb-2"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {role.count}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{role.title}</h3>
                <p className="text-sm text-[#9BAECA]">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12 text-center"
        >
          <h2
            className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Ready to Work Together?
          </h2>
          <p className="text-base leading-relaxed text-[#9BAECA] mb-8 max-w-2xl mx-auto">
            Let's talk about your practice's revenue cycle challenges. Get a free 90-day revenue audit.
          </p>
          <a href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="about-cta-button"
              className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
            >
              Get Your Free Audit
            </motion.button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;