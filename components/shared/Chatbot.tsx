'use client';
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import { restaurants } from '@/lib/mock-data';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'bot', text: 'Hi! I am the Bitezy Assistant. Ask me about our restaurants, cuisines, Solana deposits, or cancellation policies!' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isMinimized]);

  const generateResponse = (query: string): string => {
    const q = query.toLowerCase();
    
    // Greetings
    if (q.match(/^(hi|hello|hey|greetings|howdy|what's up)/)) {
      return "Hello there! How can I help you find the perfect dining experience today?";
    }

    // Try to find a restaurant match (name, cuisine, location, tags, menu items)
    let bestMatches = [];
    
    for (const r of restaurants) {
      let score = 0;
      if (r.name.toLowerCase().includes(q) || q.includes(r.name.toLowerCase().split(' ')[0])) score += 10;
      if (r.cuisine.toLowerCase().includes(q) || q.includes(r.cuisine.toLowerCase())) score += 5;
      if (r.neighborhood.toLowerCase().includes(q) || q.includes(r.neighborhood.toLowerCase().split(',')[0])) score += 5;
      if (r.tags.some(t => t.toLowerCase().includes(q) || q.includes(t.toLowerCase()))) score += 3;
      if (r.menuHighlights.some(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q))) score += 4;
      
      if (score > 0) {
        bestMatches.push({ restaurant: r, score });
      }
    }

    bestMatches.sort((a, b) => b.score - a.score);

    if (bestMatches.length > 0) {
      const topMatch = bestMatches[0].restaurant;

      // Check intent for the matched restaurant
      if (q.match(/cancel|policy|refund/)) {
        return `${topMatch.name}'s cancellation policy is: ${topMatch.cancellationPolicy}`;
      }
      if (q.match(/address|where|location/)) {
        return `You can find ${topMatch.name} at ${topMatch.address}.`;
      }
      if (q.match(/menu|food|serve|eat|dish/)) {
        const menu = topMatch.menuHighlights.map(m => `${m.name} ($${m.price}) - ${m.desc}`).join('. ');
        return `Here are some menu highlights from ${topMatch.name}: ${menu}.`;
      }
      if (q.match(/price|cost|expensive|cheap|affordable/)) {
        return `${topMatch.name} has a price range of ${topMatch.priceRange}.`;
      }
      if (q.match(/rating|review|good|stars/)) {
        return `${topMatch.name} has an excellent rating of ${topMatch.rating} stars based on ${topMatch.reviewCount} reviews.`;
      }
      if (q.match(/time|open|hours/)) {
        return `${topMatch.name} is open ${topMatch.openHours}.`;
      }

      // If multiple matches, list them
      if (bestMatches.length > 1 && bestMatches[0].score < 10) {
        const names = bestMatches.slice(0, 3).map(m => m.restaurant.name).join(', ');
        return `I found a few places that might interest you: ${names}. Would you like details on any of them?`;
      }

      // Generic info for the top match
      return `${topMatch.name} is a ${topMatch.priceRange} ${topMatch.cuisine} restaurant located in ${topMatch.neighborhood}. ${topMatch.description}`;
    }

    // High-level filters if no specific match
    if (q.match(/cheap|affordable|\$/) && !q.match(/\$\$\$/)) {
      const affordable = restaurants.filter(r => r.priceRange === '$$' || r.priceRange === '$').map(r => r.name).join(', ');
      return affordable ? `Some of our more affordable options include: ${affordable}.` : "I couldn't find anything matching that.";
    }
    if (q.match(/expensive|fancy|luxury|\$\$\$/)) {
      const fancy = restaurants.filter(r => r.priceRange === '$$$$' || r.priceRange === '$$$').map(r => r.name).join(', ');
      return fancy ? `For a premium luxury experience, check out: ${fancy}.` : "I couldn't find anything matching that.";
    }
    if (q.match(/top rated|best|highest rated/)) {
      const best = [...restaurants].sort((a, b) => b.rating - a.rating).slice(0, 3).map(r => `${r.name} (${r.rating}⭐)`).join(', ');
      return `Our highest rated restaurants are: ${best}.`;
    }

    // Default fallback
    return "I'm not quite sure. You can ask me about specific restaurants, cuisines, locations, menu items, or general questions like 'Show me top rated restaurants' or 'What is the cancellation policy for Bukhara?'";
  };

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate bot thinking time
    setTimeout(() => {
      const botMsg: Message = { id: (Date.now() + 1).toString(), sender: 'bot', text: generateResponse(userMsg.text) };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform z-50 animate-bounce-soft"
      >
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className={`fixed right-6 z-50 transition-all duration-300 ease-in-out ${isMinimized ? 'bottom-6 w-80 h-14' : 'bottom-6 w-80 sm:w-96 h-[500px] max-h-[80vh]'}`}>
      <div className="card border-accent-500/30 bg-primary-900 flex flex-col h-full shadow-2xl p-0 overflow-hidden relative">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-600 to-accent-500 p-4 flex items-center justify-between text-white shrink-0">
          <div className="flex items-center gap-2">
            <Bot size={20} />
            <h3 className="font-semibold text-sm">Bitezy Assistant</h3>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setIsMinimized(!isMinimized)} className="hover:bg-white/20 p-1 rounded transition-colors">
              {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
            </button>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        {!isMinimized && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-primary-900/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-accent-500/20 flex items-center justify-center shrink-0 mt-1">
                      <Bot size={12} className="text-accent-500" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-accent-500 text-white rounded-tr-sm' 
                      : 'glass border border-white/10 text-white/80 rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-6 h-6 rounded-full bg-primary-700 flex items-center justify-center shrink-0 mt-1">
                      <User size={12} className="text-white/70" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 border-t border-white/10 bg-primary-800 shrink-0">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about restaurants..."
                  className="w-full bg-primary-900 border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-accent-500/50 transition-colors"
                />
                <button 
                  type="submit" 
                  disabled={!input.trim()}
                  className="absolute right-2 p-1.5 bg-accent-500 text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-400 transition-colors"
                >
                  <Send size={14} className="ml-0.5" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
