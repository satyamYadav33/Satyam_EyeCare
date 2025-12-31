
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Tag, BookOpen, Clock, Heart, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import MyopiaCalculator from '../components/MyopiaCalculator';

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!selectedPost ? (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-24">
                <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs">Knowledge Base</span>
                <h1 className="text-6xl font-black text-slate-900 mt-4 mb-8 tracking-tighter">Vision Hub</h1>
                <p className="text-slate-500 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
                  Expert insights, myopia prevention strategies, and the latest in optical health, curated for the modern Punjabi lifestyle.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {BLOG_POSTS.map((post, idx) => (
                  <motion.article 
                    key={post.id}
                    layoutId={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedPost(post.id)}
                    className="bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 group cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-white/90 backdrop-blur-md text-blue-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-10">
                      <div className="flex items-center space-x-4 mb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> 5 Min Read</span>
                        <span className="flex items-center"><BookOpen className="w-3 h-3 mr-1" /> Education</span>
                      </div>
                      <h2 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-blue-700 transition-colors leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-slate-500 mb-10 leading-relaxed line-clamp-2 font-medium">
                        {post.excerpt}
                      </p>
                      <button className="text-blue-600 font-black flex items-center group-hover:translate-x-2 transition-transform uppercase text-xs tracking-widest">
                        Dive Deeper <ArrowRight className="w-4 h-4 ml-2" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="max-w-4xl mx-auto"
            >
              <button 
                onClick={() => setSelectedPost(null)}
                className="mb-12 flex items-center space-x-2 text-slate-400 hover:text-slate-900 font-bold transition-colors group"
              >
                <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
                <span>Back to Hub</span>
              </button>

              <div className="bg-white rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100">
                <div className="h-[400px] overflow-hidden relative">
                  <img 
                    src={BLOG_POSTS.find(p => p.id === selectedPost)?.image} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-12">
                     <div>
                        <span className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                          {BLOG_POSTS.find(p => p.id === selectedPost)?.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                          {BLOG_POSTS.find(p => p.id === selectedPost)?.title}
                        </h1>
                     </div>
                  </div>
                </div>

                <div className="p-12 md:p-20 prose prose-lg prose-slate max-w-none">
                  <div className="flex items-center justify-between mb-16 pb-8 border-b border-slate-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center font-black">
                        {BLOG_POSTS.find(p => p.id === selectedPost)?.author[0]}
                      </div>
                      <div>
                        <p className="font-black text-slate-900">Dr. Satyam Sharma</p>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Chief Optometrist • Ludhiana</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                       <button className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all">
                          <Share2 className="w-5 h-5" />
                       </button>
                       <button className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all">
                          <Heart className="w-5 h-5" />
                       </button>
                    </div>
                  </div>

                  <p className="text-xl font-medium text-slate-600 leading-relaxed mb-10">
                    The modern era of digital lifestyle has brought unprecedented strain on our visual systems. Especially in urban hubs like Ludhiana, where screen time is at an all-time high, understanding myopia isn't just medical—it's essential for quality of life.
                  </p>

                  <h3 className="text-2xl font-black text-slate-900 mb-6">Estimate Your Myopia Risk</h3>
                  <p className="text-slate-500 mb-10">
                    We've developed this proprietary tool to help you understand your visual risk profile. Try it below:
                  </p>

                  {/* Interactive Component Injection (Simulated MDX) */}
                  <MyopiaCalculator />

                  <h3 className="text-2xl font-black text-slate-900 mb-6 mt-16">Key Takeaways</h3>
                  <ul className="space-y-4 text-slate-600 font-medium">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 mr-4 shrink-0" />
                      Take breaks every 20 minutes (the 20-20-20 rule).
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 mr-4 shrink-0" />
                      Ensure your workspace has balanced ambient lighting.
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-2.5 mr-4 shrink-0" />
                      Get a professional digital refraction test annually.
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Blog;
