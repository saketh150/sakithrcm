import { motion } from 'framer-motion';
import { Database, Brain, Shield, BarChart3, CheckCircle2 } from 'lucide-react';

const ClearClaimPage = () => {
  const engineSteps = [
    {
      icon: Database,
      step: 'Step 1',
      title: 'Data Capture',
      description: 'Every claim is logged by payer, procedure code, diagnosis code, modifier, and outcome. We build a comprehensive knowledge base of your practice’s billing patterns.',
    },
    {
      icon: Brain,
      step: 'Step 2',
      title: 'Pattern Learning',
      description: 'Our AI engine identifies payer-specific denial triggers—code combinations, medical necessity mismatches, and timing issues that lead to rejections.',
    },
    {
      icon: Shield,
      step: 'Step 3',
      title: 'Pre-Submission Scrubbing',
      description: 'Before claims reach the clearinghouse, high-risk claims are flagged and corrected. We validate against 5,000+ payer-specific edits.',
    },
    {
      icon: BarChart3,
      step: 'Step 4',
      title: 'Client Dashboard',
      description: 'You get real-time visibility into denial risk scores, revenue at risk, and recommended actions—all in an intuitive dashboard.',
    },
  ];

  return (
    <div className="bg-[#0A1628] min-h-screen">
      {/* Hero Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">AI-POWERED RCM</p>
            <h1
              className="text-3xl md:text-5xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              data-testid="clearclaim-page-title"
            >
              ClearClaim Intelligence™
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-[#9BAECA] max-w-4xl mx-auto">
              The only AI-driven denial prevention engine built specifically for small and mid-size physician practices. Stop fighting denials after the fact. Prevent them before they happen.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <img
              src="https://static.prod-images.emergentagent.com/jobs/8d317f5e-e96b-4686-9e81-bac99eb0d597/images/a633e00a5b72c953050e5a6d26ac6c7fc902220a4de0890543ba379200108574.png"
              alt="ClearClaim Intelligence"
              className="w-full h-auto max-w-4xl mx-auto shadow-[0_0_30px_rgba(13,140,140,0.15)]"
              data-testid="clearclaim-hero-image"
            />
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 md:py-32 bg-[#11213A]" data-testid="how-it-works-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              The 4-Step ClearClaim Engine
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
              Our proprietary AI system learns from every claim submission and continuously improves denial prevention.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {engineSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="backdrop-blur-xl bg-[#0A1628]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8"
                data-testid={`engine-step-${idx}`}
              >
                <step.icon className="w-12 h-12 text-[#0D8C8C] mb-4" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-2">{step.step}</p>
                <h3 className="text-xl md:text-2xl font-medium text-white mb-4">{step.title}</h3>
                <p className="text-sm text-[#9BAECA] leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 md:py-32" data-testid="comparison-section">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              The Results Speak for Themselves
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            <table className="w-full" data-testid="comparison-table">
              <thead className="bg-[#0A1628]">
                <tr>
                  <th className="text-left p-6 text-white font-semibold">Metric</th>
                  <th className="text-center p-6 text-white font-semibold">Industry Average</th>
                  <th className="text-center p-6 text-[#0D8C8C] font-semibold">Midasis + ClearClaim</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <td className="p-6 text-[#9BAECA]">First-Pass Acceptance Rate</td>
                  <td className="p-6 text-center text-[#9BAECA]">82-85%</td>
                  <td className="p-6 text-center text-[#0D8C8C] font-bold text-xl">96%+</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="p-6 text-[#9BAECA]">Denial Recovery Rate</td>
                  <td className="p-6 text-center text-[#9BAECA]">60-70%</td>
                  <td className="p-6 text-center text-[#0D8C8C] font-bold text-xl">85-90%</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="p-6 text-[#9BAECA]">Average Days in AR</td>
                  <td className="p-6 text-center text-[#9BAECA]">45-55 days</td>
                  <td className="p-6 text-center text-[#0D8C8C] font-bold text-xl">35-40 days</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="p-6 text-[#9BAECA]">Net Collection Rate</td>
                  <td className="p-6 text-center text-[#9BAECA]">92-95%</td>
                  <td className="p-6 text-center text-[#0D8C8C] font-bold text-xl">97-99%</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32 bg-[#11213A]" data-testid="clearclaim-cta-section">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              See ClearClaim Intelligence in Action
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] mb-8">
              Request a free revenue audit and we'll show you exactly how much ClearClaim AI could recover for your practice.
            </p>
            <a href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="clearclaim-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Request Free Audit
              </motion.button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ClearClaimPage;