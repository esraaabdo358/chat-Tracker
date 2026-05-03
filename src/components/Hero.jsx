import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="pt-20 pb-12 min-h-screen flex items-center" style={{backgroundColor: '#F8F9FA'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12 w-full">
        <motion.div
          className="md:w-1/2 text-center md:text-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6" style={{color: '#0B2C5C'}}>
            مستشارك المالي الذكي <br />
            <span style={{color: '#C49A45'}}>سند</span> في كل خطوة
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            نحن هنا لتقديم أفضل الاستشارات المالية الخاصة بالبنك الأهلي المصري وبنك مصر، لمساعدتك في اتخاذ قرارات مالية سليمة ومدروسة.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              className="text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors shadow-lg"
              style={{backgroundColor: '#0B2C5C'}}
              onMouseEnter={e => e.target.style.backgroundColor = '#071e3d'}
              onMouseLeave={e => e.target.style.backgroundColor = '#0B2C5C'}
            >
              ابدأ المحادثة الآن
            </button>
            <button
              className="bg-white px-8 py-3 rounded-lg font-bold text-lg transition-colors border-2"
              style={{color: '#0B2C5C', borderColor: '#0B2C5C'}}
            >
              اكتشف خدماتنا
            </button>
          </div>
        </motion.div>

        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-3xl opacity-20 animate-pulse" style={{background: 'linear-gradient(to right, #0B2C5C, #C49A45)'}}></div>
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Financial Advisor"
              className="relative rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
