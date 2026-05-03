import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Calculator, Building2 } from 'lucide-react';

const BLUE = '#0B2C5C';
const GOLD = '#C49A45';

const InterestCalculator = () => {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('27');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const numAmount = parseFloat(amount);
    const numRate = parseFloat(rate);
    if (!isNaN(numAmount) && !isNaN(numRate) && numAmount > 0) {
      const annualProfit = (numAmount * numRate) / 100;
      setResult(annualProfit);
    }
  };

  return (
    <div className="mt-3 p-3 rounded-xl border" style={{backgroundColor: '#EFF6FF', borderColor: '#BFDBFE'}}>
      <div className="flex items-center gap-2 font-bold text-sm mb-2" style={{color: BLUE}}>
        <Calculator className="w-4 h-4" />
        <span>حاسبة العوائد</span>
      </div>
      <input
        type="number"
        placeholder="المبلغ (ج.م)"
        className="w-full text-sm p-2 rounded border border-gray-200 mb-2 focus:outline-none text-right bg-white"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        dir="rtl"
      />
      <select
        className="w-full text-sm p-2 rounded border border-gray-200 mb-2 focus:outline-none text-right bg-white"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        dir="rtl"
      >
        <option value="27">27% (سنوي - نهاية المدة)</option>
        <option value="23.5">23.5% (شهري)</option>
        <option value="22">22% (ربع سنوي)</option>
      </select>
      <button
        onClick={calculate}
        className="w-full text-white text-xs py-2 rounded transition-colors"
        style={{backgroundColor: BLUE}}
      >
        احسب الأرباح
      </button>
      {result !== null && (
        <div className="mt-2 text-center text-sm font-bold text-green-700 bg-green-50 p-2 rounded border border-green-200">
          الربح السنوي: {result.toLocaleString('ar-EG')} ج.م
        </div>
      )}
    </div>
  );
};

const getBotResponse = (text) => {
  const lower = text.toLowerCase();
  if (lower.includes('شهادات') || lower.includes('شهادة') || lower.includes('استثمار')) {
    return {
      text: "🏦 يقدم البنك الأهلي وبنك مصر شهادات استثمار بعوائد تنافسية:\n• 27% سنوياً (تُصرف في نهاية المدة - 3 سنوات)\n• 23.5% سنوياً (تُصرف شهرياً)\n• 22% (ربع سنوي)\n\nهل تريد حساب أرباحك على مبلغ معين؟",
      hasCalculator: true
    };
  }
  if (lower.includes('قروض') || lower.includes('قرض') || lower.includes('تمويل')) {
    return { text: "💳 تتوفر خدمات التمويل:\n• قروض شخصية تصل لـ 5 مليون ج.م\n• قروض سيارات بأسعار منافسة\n• تمويل عقاري حتى 20 سنة\n• قروض أعمال وتمويل المشاريع\n\nيمكنك زيارة أقرب فرع أو التواصل مع خدمة العملاء للاستفسار." };
  }
  if (lower.includes('البنك الأهلي') || lower.includes('الاهلي') || lower.includes('nbe')) {
    return { text: "🏛️ البنك الأهلي المصري - أعرق البنوك المصرية:\n• الموقع الرسمي: nbe.com.eg\n• خط خدمة العملاء: 19623\n• تطبيق NBE Mobile Banking متاح على iOS و Android\n\nيقدم مجموعة شاملة من الخدمات المصرفية الرقمية والتقليدية." };
  }
  if (lower.includes('بنك مصر') || lower.includes('banque misr')) {
    return { text: "🏛️ بنك مصر - الرائد في الخدمات المصرفية:\n• الموقع الرسمي: banquemisr.com\n• خط خدمة العملاء: 19888\n• تطبيق Banque Misr متاح على iOS و Android\n\nيتميز بخدماته الرقمية المتطورة وشبكة فروعه الواسعة في جميع أنحاء مصر." };
  }
  if (lower.includes('فائدة') || lower.includes('عائد') || lower.includes('ربح')) {
    return {
      text: "📊 أعلى عوائد متاحة حالياً:\n• الشهادات الثلاثية بـ 27% سنوياً\n• الشهادات ذات العائد الشهري بـ 23.5%\n\nهل تريد حساب عائدك على مبلغ معين؟",
      hasCalculator: true
    };
  }
  if (lower.includes('مرحب') || lower.includes('أهلا') || lower.includes('هلا') || lower.includes('السلام')) {
    return { text: "أهلاً وسهلاً! 👋 أنا سند، مساعدك المالي الذكي. يسعدني مساعدتك في أي استفسار يخص:\n• شهادات الاستثمار والعوائد\n• القروض والتمويل\n• خدمات البنك الأهلي وبنك مصر\n\nما الذي يمكنني مساعدتك فيه؟" };
  }
  return { text: "شكراً لتواصلك معنا! 😊 يمكنني مساعدتك في:\n• 📜 شهادات الاستثمار وحساب عوائدها\n• 💳 القروض والتمويل\n• 🏛️ معلومات البنك الأهلي المصري\n• 🏛️ معلومات بنك مصر\n\nفقط اكتب ما تريد الاستفسار عنه!" };
};

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "مرحباً بك! 👋 أنا 'سند'، مساعدك المالي الذكي المتخصص في خدمات البنك الأهلي المصري وبنك مصر.\n\nكيف يمكنني مساعدتك اليوم؟",
      sender: 'bot'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(userMessage.text);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: response.text,
        sender: 'bot',
        hasCalculator: response.hasCalculator || false
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickReplies = ['شهادات الاستثمار', 'القروض', 'البنك الأهلي', 'بنك مصر'];

  return (
    <div className="fixed bottom-6 left-6 z-50" dir="rtl">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 border border-gray-100"
            style={{ width: '360px', height: '520px' }}
          >
            {/* Header */}
            <div className="text-white p-4 flex justify-between items-center flex-shrink-0" style={{backgroundColor: BLUE}}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{backgroundColor: GOLD}}>
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">المساعد المالي "سند"</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    <p className="text-xs text-blue-200">متصل الآن</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-blue-800 p-1.5 rounded-full transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3" style={{backgroundColor: '#F8FAFC'}}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                    style={msg.sender === 'user'
                      ? { backgroundColor: GOLD, color: 'white', borderBottomLeftRadius: 4 }
                      : { backgroundColor: 'white', color: '#1f2937', borderBottomRightRadius: 4, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', border: '1px solid #f0f0f0' }
                    }
                  >
                    {msg.text}
                    {msg.hasCalculator && <InterestCalculator />}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-1 items-center" style={{borderBottomRightRadius: 4}}>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto flex-shrink-0 border-t border-gray-50">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => {
                    setInputValue(reply);
                    setTimeout(() => {
                      const userMessage = { id: Date.now(), text: reply, sender: 'user' };
                      setMessages(prev => [...prev, userMessage]);
                      setIsTyping(true);
                      setTimeout(() => {
                        const response = getBotResponse(reply);
                        setMessages(prev => [...prev, { id: Date.now() + 1, text: response.text, sender: 'bot', hasCalculator: response.hasCalculator || false }]);
                        setIsTyping(false);
                      }, 1200);
                      setInputValue('');
                    }, 100);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full border whitespace-nowrap flex-shrink-0 transition-colors hover:text-white"
                  style={{borderColor: BLUE, color: BLUE}}
                  onMouseEnter={e => { e.target.style.backgroundColor = BLUE; e.target.style.color = 'white'; }}
                  onMouseLeave={e => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = BLUE; }}
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-white border-t border-gray-100 flex gap-2 flex-shrink-0">
              <input
                type="text"
                placeholder="اكتب استفسارك هنا..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 border-none"
                style={{'--tw-ring-color': BLUE}}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                dir="rtl"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="text-white p-2.5 rounded-full transition-colors flex-shrink-0 disabled:opacity-50"
                style={{backgroundColor: BLUE}}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <div className="flex justify-end">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 text-white rounded-full flex items-center justify-center shadow-2xl transition-colors relative"
          style={{backgroundColor: BLUE}}
        >
          <AnimatePresence mode="wait">
            {isOpen
              ? <motion.div key="x" initial={{rotate: -90, opacity: 0}} animate={{rotate: 0, opacity: 1}} exit={{rotate: 90, opacity: 0}} transition={{duration: 0.2}}><X className="w-6 h-6" /></motion.div>
              : <motion.div key="msg" initial={{rotate: 90, opacity: 0}} animate={{rotate: 0, opacity: 1}} exit={{rotate: -90, opacity: 0}} transition={{duration: 0.2}}><MessageSquare className="w-6 h-6" /></motion.div>
            }
          </AnimatePresence>
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">1</span>
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default ChatbotWidget;
