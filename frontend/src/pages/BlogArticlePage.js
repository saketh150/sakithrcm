import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft } from 'lucide-react';
import blogArticles from '../data/blogArticles.json';

const BlogArticlePage = () => {
  const { id } = useParams();
  const article = blogArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-[#0D8C8C] hover:text-[#0A7272]">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A1628] min-h-screen py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
        <Link
          to="/blog"
          className="inline-flex items-center text-[#0D8C8C] hover:text-[#0A7272] transition-colors mb-8"
          data-testid="back-to-blog-link"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span>Back to Blog</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs font-bold uppercase tracking-[0.15em] text-[#E8A020] mb-4">
            {article.category}
          </div>
          <h1
            className="text-3xl md:text-4xl font-bold tracking-tight leading-snug text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            data-testid="article-title"
          >
            {article.title}
          </h1>
          <div className="flex items-center space-x-2 text-sm text-[#9BAECA] mb-12">
            <Calendar className="w-4 h-4" />
            <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>

          <div className="backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 md:p-12">
            <div className="prose prose-invert max-w-none">
              {article.content.map((block, idx) => {
                if (block.type === 'paragraph') {
                  return (
                    <p key={idx} className="text-base leading-relaxed text-[#9BAECA] mb-6">
                      {block.text}
                    </p>
                  );
                }
                if (block.type === 'heading') {
                  return (
                    <h2
                      key={idx}
                      className="text-2xl font-semibold text-white mt-10 mb-4"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'list') {
                  return (
                    <ul key={idx} className="space-y-3 mb-6">
                      {block.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start space-x-3">
                          <span className="text-[#0D8C8C] mt-1">•</span>
                          <span className="text-base text-[#9BAECA] leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 backdrop-blur-xl bg-[#11213A]/60 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-12 text-center"
          >
            <h2
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Want to See Your Practice's Numbers?
            </h2>
            <p className="text-base leading-relaxed text-[#9BAECA] mb-8 max-w-2xl mx-auto">
              Get a free 90-day revenue audit. We'll show you exactly where your revenue is leaking.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="article-cta-button"
                className="bg-[#E8A020] text-[#0A1628] hover:bg-[#C9881A] transition-colors rounded-none px-8 py-4 font-bold text-lg"
              >
                Request Free Audit
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogArticlePage;