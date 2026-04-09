import { motion } from 'framer-motion';
import { Shield, Lock, FileCheck, Server, Users, BarChart3 } from 'lucide-react';

const CompliancePage = () => {
  const complianceStack = [
    {
      title: 'HIPAA Privacy & Security Rule',
      description: 'Full compliance with 45 CFR Part 160 and Part 164. All staff trained on PHI handling, breach notification procedures, and patient rights.',
    },
    {
      title: 'ISO 27001:2022 Certified ISMS',
      description: 'Information Security Management System certified to international standards. Annual third-party audits ensure continuous compliance.',
    },
    {
      title: 'ISO 9001:2015 Quality System',
      description: 'Quality management system covering all revenue cycle processes. Continuous improvement framework with documented procedures.',
    },
    {
      title: 'DPDP Act 2023 (India)',
      description: 'Full compliance with India’s Digital Personal Data Protection Act for our Hyderabad operations.',
    },
    {
      title: 'SOC 2 Roadmap',
      description: 'Currently pursuing SOC 2 Type II certification. Expected completion Q3 2025.',
    },
  ];

  const securityLayers = [
    {
      icon: Server,
      title: 'Physical Security',
      items: ['Biometric access control', '24/7 security monitoring', 'Restricted server room access', 'Visitor logs and escort policy'],
    },
    {
      icon: Lock,
      title: 'Network Security',
      items: ['Next-gen firewall', 'Intrusion detection/prevention', 'VPN for all remote access', 'Network segmentation'],
    },
    {
      icon: Users,
      title: 'Identity & Access',
      items: ['Multi-factor authentication', 'Role-based access control', 'Least privilege principle', 'Quarterly access reviews'],
    },
    {
      icon: FileCheck,
      title: 'Data Protection',
      items: ['AES-256 encryption at rest', 'TLS 1.3 in transit', 'Automated daily backups', 'Data retention policies'],
    },
    {
      icon: Shield,
      title: 'Application Security',
      items: ['Secure coding standards', 'Vulnerability scanning', 'Penetration testing (annual)', 'Patch management'],
    },
    {
      icon: BarChart3,
      title: 'Governance & Monitoring',
      items: ['Security incident response plan', 'Audit logging and SIEM', 'Annual risk assessments', 'Employee security training'],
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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">SECURITY & COMPLIANCE</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="compliance-page-title"
          >
            Your Data Security Is Our Priority
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            We handle Protected Health Information with the same rigor as the largest health systems. Our multi-layered security architecture meets or exceeds all regulatory requirements.
          </p>
        </motion.div>

        {/* Compliance Stack */}
        <section className="mb-20" data-testid="compliance-stack-section">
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
              Compliance Stack
            </h2>
          </motion.div>

          <div className="space-y-6">
            {complianceStack.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6"
                data-testid={`compliance-item-${idx}`}
              >
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#9BAECA] leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6-Layer Security Architecture */}
        <section data-testid="security-architecture-section">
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
              6-Layer Security Architecture
            </h2>
            <p className="text-base text-[#9BAECA] max-w-3xl mx-auto">
              Defense in depth: every layer adds protection for your patient data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityLayers.map((layer, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6"
                data-testid={`security-layer-${idx}`}
              >
                <layer.icon className="w-10 h-10 text-[#0D8C8C] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-4">{layer.title}</h3>
                <ul className="space-y-2">
                  {layer.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start space-x-2">
                      <span className="text-[#0D8C8C] mt-1">•</span>
                      <span className="text-sm text-[#9BAECA]">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BAA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12 text-center"
          data-testid="baa-section"
        >
          <Shield className="w-16 h-16 text-[#0D8C8C] mx-auto mb-6" />
          <h2
            className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Business Associate Agreement Included
          </h2>
          <p className="text-base leading-relaxed text-[#9BAECA] mb-8 max-w-2xl mx-auto">
            We execute a HIPAA Business Associate Agreement with every client. Our BAA clearly defines data handling responsibilities, breach notification procedures, and audit rights.
          </p>
          <a href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="compliance-cta-button"
              className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
            >
              Request Security Documentation
            </motion.button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default CompliancePage;