import { motion } from 'framer-motion';
import { useState } from 'react';
import ContactFormModal from '../components/ContactFormModal';

const ContactPage = () => {
  const [modalOpen, setModalOpen] = useState(true);

  return (
    <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">GET IN TOUCH</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="contact-page-title"
          >
            Request Your Free Revenue Audit
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-2xl mx-auto">
            Fill out the form below and we'll analyze 90 days of your claims data. You'll get a detailed report showing exactly where revenue is leaking and how much you could recover.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-black text-[#0D8C8C] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                5
              </div>
              <div className="text-sm text-[#9BAECA]">Business Days</div>
              <div className="text-xs text-[#5C7392] mt-1">Audit Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-[#0D8C8C] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                $0
              </div>
              <div className="text-sm text-[#9BAECA]">Cost</div>
              <div className="text-xs text-[#5C7392] mt-1">Completely Free</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-[#0D8C8C] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                90
              </div>
              <div className="text-sm text-[#9BAECA]">Days Analyzed</div>
              <div className="text-xs text-[#5C7392] mt-1">Claims Data Review</div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => setModalOpen(true)}
              data-testid="open-contact-form-button"
              className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
            >
              Open Request Form
            </button>
          </div>
        </motion.div>

        {/* What You'll Get */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-semibold text-white mb-6 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            What You'll Get
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Denial Analysis</h3>
              <p className="text-sm text-[#9BAECA]">
                Root cause breakdown of your top denial reasons with payer-specific trends.
              </p>
            </div>
            <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Revenue Leakage Report</h3>
              <p className="text-sm text-[#9BAECA]">
                Exact dollar amount being lost to denials, underpayments, and write-offs.
              </p>
            </div>
            <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Benchmarking</h3>
              <p className="text-sm text-[#9BAECA]">
                How your metrics compare to similar practices in your specialty.
              </p>
            </div>
            <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Recovery Roadmap</h3>
              <p className="text-sm text-[#9BAECA]">
                Prioritized action plan showing which denials to work first for maximum ROI.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Contact Form Modal */}
      <ContactFormModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
};

export default ContactPage;