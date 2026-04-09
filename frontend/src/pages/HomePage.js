import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Wallet,
  ShieldCheck,
  Lock,
  FileBadge2,
  Award,
  Users,
  FileText,
  CreditCard,
  BarChart3,
  RefreshCw,
  UserCheck,
} from 'lucide-react';

const AnimatedCounter = ({ end, duration = 2000, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      setCount(Math.floor(end * percentage));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const HomePage = () => {
  const kpiMetrics = [
    { value: 96, suffix: '%+', label: 'First-Pass Rate', icon: CheckCircle2 },
    { value: 60, suffix: '%', label: 'Cost Savings', icon: DollarSign },
    { value: 24, suffix: 'hr', label: 'Turnaround Time', icon: Clock },
    { value: 98, suffix: '%', label: 'Clean Claim Rate', icon: TrendingUp },
  ];

  const painPoints = [
    {
      value: '$125B',
      label: 'Lost annually to billing errors',
      icon: AlertTriangle,
    },
    {
      value: '30-40%',
      label: 'Denials never reworked',
      icon: RefreshCw,
    },
    {
      value: '85 days',
      label: 'Average AR cycle time',
      icon: Calendar,
    },
    {
      value: '$85K',
      label: 'Annual cost per biller',
      icon: Wallet,
    },
  ];

  const services = [
    {
      icon: Users,
      title: 'Patient Registration & Eligibility',
      description: 'Real-time insurance verification preventing claim rejections before services are rendered.',
    },
    {
      icon: FileText,
      title: 'Medical Coding (ICD-10/CPT)',
      description: '98%+ coding accuracy with CPC-certified coders specializing in your specialty.',
    },
    {
      icon: CreditCard,
      title: 'Charge Entry & Claim Scrubbing',
      description: 'AI-powered pre-submission validation catching errors before they reach payers.',
    },
    {
      icon: DollarSign,
      title: 'Payment Posting & Reconciliation',
      description: 'Same-day posting with automated variance detection and resolution.',
    },
    {
      icon: BarChart3,
      title: 'Denial Management & AR Follow-Up',
      description: 'Systematic denial prevention and aggressive recovery on rejected claims.',
    },
    {
      icon: UserCheck,
      title: 'Provider Credentialing',
      description: 'End-to-end credentialing management with payer enrollment tracking.',
    },
  ];

  const trustBadges = [
    { icon: ShieldCheck, text: 'HIPAA Compliant' },
    { icon: Lock, text: 'ISO 27001:2022' },
    { icon: Award, text: 'ISO 9001:2015' },
    { icon: FileBadge2, text: 'CPC Certified Coders' },
  ];

  return (
    <div className="bg-[#0A1628]">
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://static.prod-images.emergentagent.com/jobs/8d317f5e-e96b-4686-9e81-bac99eb0d597/images/4990405edde74f0c83869852eea5f3351a43d9b2abc16383dbdf38579f738144.png"
            alt="Medical office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0A1628]/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="text-5xl md:text-6xl font-black tracking-tighter leading-tight text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
              data-testid="hero-headline"
            >
              Your Revenue. <span className="text-[#0D8C8C]">Our Obsession.</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#9BAECA] mb-12 max-w-3xl mx-auto leading-relaxed">
              AI-augmented RCM services for US physician practices.
            </p>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="hero-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Get Your Free Revenue Audit
              </motion.button>
            </Link>
          </motion.div>

          {/* KPI Counters */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
            data-testid="kpi-metrics"
          >
            {kpiMetrics.map((metric, idx) => (
              <div
                key={idx}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6"
                data-testid={`kpi-metric-${idx}`}
              >
                <metric.icon className="w-8 h-8 text-[#0D8C8C] mb-4 mx-auto" />
                <div className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  <AnimatedCounter end={metric.value} suffix={metric.suffix} />
                </div>
                <div className="text-sm text-[#9BAECA]">{metric.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 md:py-32" data-testid="problem-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">THE PROBLEM</p>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              US Physician Practices Are Bleeding Revenue
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
              While you focus on patient care, inefficient billing drains 15-20% of your potential revenue. Here's the reality:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {painPoints.map((point, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 hover:-translate-y-1 transition-transform"
                data-testid={`pain-point-${idx}`}
              >
                <point.icon className="w-12 h-12 text-[#E8A020] mb-4" />
                <div className="text-3xl font-black text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {point.value}
                </div>
                <p className="text-sm text-[#9BAECA]">{point.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We're Different */}
      <section className="py-24 md:py-32 bg-[#11213A]" data-testid="differentiator-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">HOW WE'RE DIFFERENT</p>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              AI That Prevents Denials Before They Happen
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://static.prod-images.emergentagent.com/jobs/8d317f5e-e96b-4686-9e81-bac99eb0d597/images/a633e00a5b72c953050e5a6d26ac6c7fc902220a4de0890543ba379200108574.png"
                alt="ClearClaim Intelligence AI"
                className="w-full h-auto shadow-[0_0_30px_rgba(13,140,140,0.15)]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                ClearClaim Intelligence™
              </h3>
              <p className="text-base leading-relaxed text-[#9BAECA] mb-6">
                Most RCM companies react to denials. We prevent them. Our proprietary AI engine analyzes every claim against payer-specific rules and historical denial patterns—flagging issues before submission.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D8C8C] flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-white">96%+ First-Pass Acceptance Rate</div>
                    <div className="text-sm text-[#9BAECA]">vs. 82-85% industry average</div>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D8C8C] flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-white">Real-Time Denial Risk Scoring</div>
                    <div className="text-sm text-[#9BAECA]">Every claim gets a risk score before submission</div>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D8C8C] flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-white">Payer-Specific Intelligence</div>
                    <div className="text-sm text-[#9BAECA]">AI learns denial triggers unique to each payer</div>
                  </div>
                </li>
              </ul>
              <Link to="/clearclaim">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  data-testid="learn-more-clearclaim"
                  className="mt-8 bg-transparent border border-[#0D8C8C] text-[#0D8C8C] hover:bg-[#0D8C8C]/10 transition-colors rounded-none px-6 py-3 font-semibold"
                >
                  Learn More About ClearClaim AI
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">OUR SERVICES</p>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Complete Revenue Cycle Management
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
              From patient registration to final payment, we manage every step of your revenue cycle.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 hover:-translate-y-1 transition-transform"
                data-testid={`service-card-${idx}`}
              >
                <service.icon className="w-10 h-10 text-[#0D8C8C] mb-4" />
                <h3 className="text-xl md:text-2xl font-medium text-white mb-3">{service.title}</h3>
                <p className="text-sm text-[#9BAECA] leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                data-testid="view-all-services-button"
                className="bg-[#0D8C8C] text-white hover:bg-[#0A7272] transition-colors rounded-none px-6 py-3 font-semibold"
              >
                View All Services
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-[#11213A]" data-testid="trust-badges-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-center text-xs font-bold uppercase tracking-[0.2em] text-[#9BAECA] mb-8">
              TRUSTED & CERTIFIED
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center backdrop-blur-xl bg-[#0A1628]/60 border border-white/10 p-6"
                  data-testid={`trust-badge-${idx}`}
                >
                  <badge.icon className="w-12 h-12 text-[#0D8C8C] mb-3" />
                  <span className="text-sm text-[#9BAECA] font-medium text-center">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-32" data-testid="final-cta-section">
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
              Stop Leaving Money on the Table
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] mb-8">
              Get a free 90-day revenue audit. We'll analyze your claims data and show you exactly where revenue is leaking—and how much you could recover.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="final-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Request Your Free Audit
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
