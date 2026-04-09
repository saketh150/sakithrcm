import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import blogArticles from '../data/blogArticles.json';

const BlogPage = () => {
  return (
    <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8A020] mb-4">INSIGHTS & RESOURCES</p>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="blog-page-title"
          >
            Revenue Cycle Intelligence
          </h1>
          <p className="text-base leading-relaxed text-[#9BAECA] max-w-3xl mx-auto">
            Practical insights on medical billing, denial management, and revenue optimization for physician practices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              data-testid={`blog-card-${idx}`}
            >
              <Link to={`/blog/${article.id}`}>
                <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden hover:-translate-y-1 transition-transform h-full flex flex-col">
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center space-x-2 text-xs text-[#9BAECA] mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="text-xs font-bold uppercase tracking-[0.15em] text-[#E8A020] mb-3">
                      {article.category}
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-3 flex-1">{article.title}</h2>
                    <p className="text-sm text-[#9BAECA] leading-relaxed mb-4">{article.excerpt}</p>
                    <div className="flex items-center text-[#0D8C8C] hover:text-[#0A7272] transition-colors">
                      <span className="text-sm font-semibold">Read Article</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;