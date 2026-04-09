import { motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, TrendingUp } from 'lucide-react';

const PricingPage = () => {
  const [monthlyCollections, setMonthlyCollections] = useState(150000);
  const [numPhysicians, setNumPhysicians] = useState(3);

  const pricingModels = [
    {
      name: 'Percentage of Collections',
      price: '4-6%',
      description: 'of net collections',
      features: [
        'No upfront costs',
        'We only win when you win',
        'All RCM services included',
        'ClearClaim AI included',
        'Monthly reporting',
      ],
      popular: false,
    },
    {
      name: 'Dedicated FTE Model',
      price: '$1,200',
      description: 'per physician/month',
      features: [
        'Predictable monthly cost',
        'Dedicated billing team',
        'All RCM services included',
        'ClearClaim AI included',
        'Real-time dashboard access',
        'Best value for established practices',
      ],
      popular: true,
    },
    {
      name: 'AR Recovery Campaign',
      price: '15-20%',
      description: 'of recovered amount',
      features: [
        'Clean up aged AR (90+ days)',
        'One-time project or ongoing',
        'No recovery, no fee',
        'Average recovery: $50K-200K',
        'Ideal for practice transitions',
      ],
      popular: false,
    },
  ];

  // ROI Calculator
  const inHouseCost = numPhysicians * 4166; // ~$50K per year per physician / 12 months
  const midasisCost = numPhysicians * 1200;
  const monthlySavings = inHouseCost - midasisCost;
  const annualSavings = monthlySavings * 12;
  const percentageSavings = ((monthlySavings / inHouseCost) * 100).toFixed(0);

  return (
    <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">PRICING</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="pricing-page-title"
          >
            Transparent Pricing, Maximum Value
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            Choose the pricing model that fits your practice. All models include complete RCM services and ClearClaim AI.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pricingModels.map((model, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`backdrop-blur-xl border shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 relative ${
                model.popular
                  ? 'bg-[#0D8C8C]/10 border-[#0D8C8C] shadow-[0_0_30px_rgba(13,140,140,0.15)]'
                  : 'bg-[#11213A]/60 border-white/10'
              }`}
              data-testid={`pricing-card-${idx}`}
            >
              {model.popular && (
                <div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#0D8C8C] text-white px-4 py-1 text-xs font-bold uppercase tracking-wider"
                  data-testid="most-popular-badge"
                >
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-semibold text-white mb-2">{model.name}</h3>
              <div className="mb-6">
                <span
                  className="text-4xl font-black text-white"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {model.price}
                </span>
                <span className="text-sm text-[#9BAECA] ml-2">{model.description}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {model.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-[#0D8C8C] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#9BAECA]">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  data-testid={`pricing-cta-${idx}`}
                  className={`w-full py-3 font-semibold transition-colors ${
                    model.popular
                      ? 'bg-[#0D8C8C] text-white hover:bg-[#0A7272]'
                      : 'bg-transparent border border-[#0D8C8C] text-[#0D8C8C] hover:bg-[#0D8C8C]/10'
                  }`}
                >
                  Get Started
                </motion.button>
              </a>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12"
          data-testid="roi-calculator"
        >
          <div className="text-center mb-8">
            <h2
              className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              ROI Calculator
            </h2>
            <p className="text-base text-[#9BAECA]">
              See how much you could save vs. in-house billing staff
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-white font-medium mb-2" htmlFor="monthly-collections">
                Monthly Collections
              </label>
              <input
                id="monthly-collections"
                type="range"
                min="50000"
                max="500000"
                step="10000"
                value={monthlyCollections}
                onChange={(e) => setMonthlyCollections(Number(e.target.value))}
                data-testid="slider-monthly-collections"
                className="w-full h-2 bg-[#0A1628] rounded-none appearance-none cursor-pointer accent-[#0D8C8C]"
              />
              <div className="text-2xl font-bold text-[#0D8C8C] mt-2">
                ${monthlyCollections.toLocaleString()}
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2" htmlFor="num-physicians">
                Number of Physicians
              </label>
              <input
                id="num-physicians"
                type="range"
                min="1"
                max="20"
                step="1"
                value={numPhysicians}
                onChange={(e) => setNumPhysicians(Number(e.target.value))}
                data-testid="slider-num-physicians"
                className="w-full h-2 bg-[#0A1628] rounded-none appearance-none cursor-pointer accent-[#0D8C8C]"
              />
              <div className="text-2xl font-bold text-[#0D8C8C] mt-2">{numPhysicians}</div>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="roi-results">
            <div className="bg-[#0A1628] border border-white/10 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#9BAECA]">In-House Cost</span>
                <TrendingUp className="w-5 h-5 text-[#E8A020]" />
              </div>
              <div className="text-3xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                ${inHouseCost.toLocaleString()}/mo
              </div>
              <div className="text-xs text-[#9BAECA] mt-1">
                ~${(inHouseCost * 12).toLocaleString()}/year
              </div>
            </div>

            <div className="bg-[#0A1628] border border-[#0D8C8C] p-6 shadow-[0_0_20px_rgba(13,140,140,0.1)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#9BAECA]">Midasis Cost</span>
                <CheckCircle2 className="w-5 h-5 text-[#0D8C8C]" />
              </div>
              <div className="text-3xl font-black text-[#0D8C8C]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                ${midasisCost.toLocaleString()}/mo
              </div>
              <div className="text-xs text-[#9BAECA] mt-1">
                ~${(midasisCost * 12).toLocaleString()}/year
              </div>
            </div>
          </div>

          <div className="mt-8 text-center p-6 bg-[#0D8C8C]/10 border border-[#0D8C8C]">
            <p className="text-sm text-[#9BAECA] mb-2">Your Estimated Savings</p>
            <div className="text-4xl font-black text-[#0D8C8C] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ${monthlySavings.toLocaleString()}/month
            </div>
            <div className="text-xl font-semibold text-white">
              ${annualSavings.toLocaleString()}/year ({percentageSavings}% savings)
            </div>
          </div>
        </motion.div>

        {/* Final Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-[#9BAECA] mb-6">
            Note: In-house cost calculation assumes ~$50K annual salary + 30% benefits per FTE billing staff. Most practices need 1 FTE per 3-4 physicians.
          </p>
          <a href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-testid="pricing-final-cta"
              className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
            >
              Get Your Custom Quote
            </motion.button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default PricingPage;