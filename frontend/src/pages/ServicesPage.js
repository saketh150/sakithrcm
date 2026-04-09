import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ServicesPage = () => {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    {
      title: 'Patient Registration & Eligibility Verification',
      shortDesc: 'Real-time insurance verification preventing claim rejections before services are rendered.',
      details: [
        'Real-time eligibility checks at time of scheduling',
        'Insurance benefit verification including co-pays, deductibles, and coverage limits',
        'Prior authorization management and tracking',
        'Patient demographic data validation',
        'Secondary insurance coordination',
        'Result: 95%+ reduction in eligibility-related denials',
      ],
    },
    {
      title: 'Medical Coding (ICD-10/CPT)',
      shortDesc: '98%+ coding accuracy with CPC-certified coders specializing in your specialty.',
      details: [
        'CPC-certified coders with specialty-specific expertise',
        'Daily coding of all encounters within 24 hours',
        'Compliance with ICD-10-CM, CPT, and HCPCS Level II',
        'Medical necessity documentation review',
        'Modifier optimization for maximum reimbursement',
        'Ongoing coder training on payer policy updates',
        'Result: 98%+ coding accuracy vs. 92-94% industry average',
      ],
    },
    {
      title: 'Charge Entry & Claim Scrubbing',
      shortDesc: 'AI-powered pre-submission validation catching errors before they reach payers.',
      details: [
        'Same-day charge entry for all encounters',
        'ClearClaim Intelligence AI scrubbing engine',
        'Pre-submission validation against 5,000+ payer-specific edits',
        'Automated code pairing validation',
        'Missing documentation flagging',
        'Denial risk scoring for every claim',
        'Result: 96%+ first-pass acceptance rate',
      ],
    },
    {
      title: 'Payment Posting & Reconciliation',
      shortDesc: 'Same-day posting with automated variance detection and resolution.',
      details: [
        'Same-day posting of all ERAs and paper EOBs',
        'Automated payment variance detection',
        'Underpayment identification and recovery',
        'Patient statement generation and mailing',
        'Credit balance monitoring and resolution',
        'Daily deposit reconciliation',
        'Result: Zero lag in AR aging',
      ],
    },
    {
      title: 'Denial Management & AR Follow-Up',
      shortDesc: 'Systematic denial prevention and aggressive recovery on rejected claims.',
      details: [
        'AI-powered denial root cause analysis',
        'Priority worklists ranked by recovery probability',
        'Systematic appeals with supporting documentation',
        'Payer outreach via phone, portal, and fax',
        'Timely filing deadline tracking',
        'Secondary and tertiary claim submission',
        'Patient balance follow-up via phone and mail',
        'Result: 85-90% denial recovery rate vs. 60-70% industry average',
      ],
    },
    {
      title: 'Provider Credentialing & Enrollment',
      shortDesc: 'End-to-end credentialing management with payer enrollment tracking.',
      details: [
        'Initial CAQH profile setup and maintenance',
        'Payer enrollment and contracting support',
        'Re-credentialing management (180-day advance notice)',
        'PECOS, state license, and DEA renewal tracking',
        'Demographic update coordination across all payers',
        'Hospital privileging support',
        'Result: Zero revenue loss due to missed re-credentialing deadlines',
      ],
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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">OUR SERVICES</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="services-page-title"
          >
            Complete Revenue Cycle Management
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            From patient check-in to final payment, we manage every step of your revenue cycle with surgical precision.
          </p>
        </motion.div>

        <div className="space-y-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden"
              data-testid={`service-card-${idx}`}
            >
              <button
                onClick={() => setExpandedService(expandedService === idx ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                data-testid={`service-toggle-${idx}`}
              >
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-medium text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-[#9BAECA]">{service.shortDesc}</p>
                </div>
                <div className="ml-4">
                  {expandedService === idx ? (
                    <ChevronUp className="w-6 h-6 text-[#0D8C8C]" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-[#0D8C8C]" />
                  )}
                </div>
              </button>

              {expandedService === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6 border-t border-white/10"
                  data-testid={`service-details-${idx}`}
                >
                  <ul className="mt-4 space-y-3">
                    {service.details.map((detail, detailIdx) => (
                      <li key={detailIdx} className="flex items-start space-x-3">
                        <span className="text-[#0D8C8C] mt-1">•</span>
                        <span className="text-sm text-[#9BAECA]">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12">
            <h2
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Ready to Optimize Your Revenue Cycle?
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] mb-8 max-w-2xl mx-auto">
              Get a free 90-day revenue audit and see exactly where you're losing money.
            </p>
            <a href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="services-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Request Free Audit
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesPage;