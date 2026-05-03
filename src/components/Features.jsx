import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, MessagesSquare, Landmark, ShieldCheck } from 'lucide-react';

const BLUE = '#0B2C5C';

const features = [
  {
    icon: <MessagesSquare className="w-8 h-8" style={{color: BLUE}} />,
    title: "مساعد ذكي على مدار الساعة",
    description: "تحدث مع 'سند' في أي وقت للإجابة على استفساراتك حول الخدمات المصرفية."
  },
  {
    icon: <Calculator className="w-8 h-8" style={{color: BLUE}} />,
    title: "حاسبة العوائد التفاعلية",
    description: "احسب أرباح شهادات الاستثمار المختلفة بسهولة من خلال أداة مدمجة."
  },
  {
    icon: <Landmark className="w-8 h-8" style={{color: BLUE}} />,
    title: "بنوك وطنية موثوقة",
    description: "معلومات محدثة ودقيقة لخدمات البنك الأهلي المصري وبنك مصر."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" style={{color: BLUE}} />,
    title: "أمان وخصوصية",
    description: "استشاراتك بأمان تام مع الحفاظ على سرية معلوماتك المالية."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4" style={{color: BLUE}}>خدمات صممت لراحتك</h2>
          <p className="text-xl text-gray-600">كل ما تحتاجه لإدارة أموالك بذكاء في مكان واحد</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow"
              style={{backgroundColor: '#F8F9FA'}}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-center mb-3" style={{color: BLUE}}>{feature.title}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
