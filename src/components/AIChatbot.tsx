import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

const chatbotResponses = [
  {
    trigger: ['help', 'start', 'hello', 'hi'],
    response: "👋 Hi! I'm your AI assistant. I can help you with:\n• Peak hour management\n• Inventory alerts\n• Order processing tips\n• Delivery coordination\n\nWhat would you like to know?"
  },
  {
    trigger: ['peak', 'rush', 'busy'],
    response: "⏰ Peak Hour Tips:\n• Accept orders within your capacity\n• Keep high-demand items stocked\n• Coordinate with delivery agents in advance\n• Use the quick action buttons for faster processing"
  },
  {
    trigger: ['inventory', 'stock', 'low stock'],
    response: "📦 Inventory Management:\n• Red items (≤3): Critical - reorder immediately\n• Yellow items (≤10): Low stock - plan restocking\n• Green items (>10): Healthy stock levels\n• Auto-update prevents overselling"
  },
  {
    trigger: ['delivery', 'agent', 'assign'],
    response: "🚚 Delivery Coordination:\n• Available agents are shown in green\n• Assign orders to agents when ready\n• Agents receive instant notifications\n• No customer data is shared - privacy-first design"
  },
  {
    trigger: ['cancel', 'rollback', 'reject'],
    response: "🔄 Order Cancellation:\n• Rejecting an order restores inventory automatically\n• Stock rollback animation shows the change\n• This prevents manual errors and keeps inventory accurate"
  }
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isBot: boolean }>>([
    { text: "👋 Hello! I'm your AI assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { text: input, isBot: false }]);

    const inputLower = input.toLowerCase();
    let response = "I'm here to help! Try asking about:\n• Peak hours\n• Inventory management\n• Delivery coordination\n• Order processing";

    for (const item of chatbotResponses) {
      if (item.trigger.some(trigger => inputLower.includes(trigger))) {
        response = item.response;
        break;
      }
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 500);

    setInput('');
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white z-50 hover:shadow-purple-500/50"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Bot className="w-8 h-8" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-8 w-96 h-[500px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl flex items-center gap-2">
                    AI Assistant
                    <Sparkles className="w-4 h-4" />
                  </h3>
                  <p className="text-sm text-white/80">Always here to help</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.isBot ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.isBot
                        ? 'bg-gradient-to-br from-purple-100 to-indigo-100 text-gray-800'
                        : 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="px-4 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:from-purple-600 hover:to-indigo-700"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                💡 AI chatbot supports onboarding and issue resolution
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
