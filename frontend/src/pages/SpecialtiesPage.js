import { motion } from 'framer-motion';

const SpecialtiesPage = () => {
  const specialties = [
    {
      name: 'Family Medicine',
      challenge: 'High patient volume with diverse diagnosis codes',
      solution: 'Streamlined coding workflows with AI validation for preventive care and chronic disease management codes.',
    },
    {
      name: 'Behavioral Health / Mental Health',
      challenge: 'Complex medical necessity requirements and frequent denials',
      solution: 'Specialty-trained coders who understand DSM-5 coding and payer-specific behavioral health policies.',
    },
    {
      name: 'Urgent Care',
      challenge: 'Fast-paced environment with after-hours billing complexity',
      solution: '24-hour charge entry with real-time eligibility verification for walk-in patients.',
    },
    {
      name: 'Orthopedics',
      challenge: 'Modifier-heavy coding with high-dollar surgical claims',
      solution: 'CPC-certified orthopedic coders with expertise in complex surgical bundling and modifiers.',
    },
    {
      name: 'Cardiology',
      challenge: 'Technical component billing and cardiac procedure bundling',
      solution: 'Subspecialty-trained coders who understand TC/PC splits and cardiac catheterization bundling rules.',
    },
    {
      name: 'Physical Therapy',
      challenge: 'Medicare therapy caps and functional limitation reporting',
      solution: 'Automated KX modifier application and therapy cap tracking to maximize reimbursement.',
    },
    {
      name: 'Dermatology',
      challenge: 'Medical vs. cosmetic procedure delineation',
      solution: 'Expert medical necessity documentation review ensuring appropriate reimbursement for medical dermatology.',
    },
    {
      name: 'Gastroenterology',
      challenge: 'Endoscopy bundling and complex procedure coding',
      solution: 'GI-specialized coders with deep knowledge of NCCI edits and endoscopy modifiers.',
    },
    {
      name: 'OB/GYN',
      challenge: 'Global maternity billing and time-based coding',
      solution: 'Maternity global billing management with automated delivery date tracking and claim splitting.',
    },
    {
      name: 'Psychiatry',
      challenge: 'Psychotherapy add-on codes and E/M time-based billing',
      solution: 'Psychiatry-trained coders experienced in psychotherapy code combinations and medication management billing.',
    },
    {
      name: 'Radiology',
      challenge: 'Technical vs. professional component splits',
      solution: 'Radiology-specific billing with automated TC/26 modifier application and contrast coding.',
    },
    {
      name: 'Telehealth',
      challenge: 'State-specific telehealth policies and modifier requirements',
      solution: 'Up-to-date telehealth policy tracking across all 50 states with correct place-of-service and modifier application.',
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
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">SPECIALTY EXPERTISE</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="specialties-page-title"
          >
            We Speak Your Specialty's Language
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            Every medical specialty has unique billing challenges. Our specialty-trained coders understand the nuances of your practice.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 hover:-translate-y-1 transition-transform"
              data-testid={`specialty-card-${idx}`}
            >
              <h3 className="text-xl font-semibold text-white mb-3">{specialty.name}</h3>
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#E8A020] mb-1">Challenge</p>
                <p className="text-sm text-[#9BAECA]">{specialty.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0D8C8C] mb-1">Our Solution</p>
                <p className="text-sm text-[#9BAECA]">{specialty.solution}</p>
              </div>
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
              Don't See Your Specialty?
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] mb-8 max-w-2xl mx-auto">
              We serve 40+ medical specialties. Contact us to discuss your specific billing challenges.
            </p>
            <a href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="specialties-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Contact Us
              </motion.button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SpecialtiesPage;