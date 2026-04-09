import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const FloatingCTA = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      data-testid="floating-book-call-button"
      className="fixed bottom-6 right-6 z-[9998] bg-[#E8A020] text-[#0A1628] rounded-full px-6 py-3 font-bold shadow-lg shadow-[#E8A020]/20 hover:bg-[#C9881A] transition-colors flex items-center space-x-2"
      style={{ pointerEvents: 'auto' }}
    >
      <Phone className="w-5 h-5" />
      <span>Book a Call</span>
    </motion.button>
  );
};

export default FloatingCTA;