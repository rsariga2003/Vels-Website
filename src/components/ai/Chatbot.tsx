"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, HelpCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

interface Message {
  sender: "user" | "bot";
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hello! Welcome to Vels University AI Helpdesk. I can help answer your questions about Admissions, Fees, Scholarships, Hostels, and Programs. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const { language } = useLanguage();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    { text: "Admissions Open 2026", query: "When does the 2026 admission open and how to apply?" },
    { text: "Fee Structure", query: "What is the fee structure of B.Tech CSE and MBA courses?" },
    { text: "Scholarships", query: "What scholarships are available for new students?" },
    { text: "Hostel Facilities", query: "Tell me about boys and girls hostel boarding and food facilities." }
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = { sender: "user", text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend })
      });
      const data = await response.json();
      
      const botMsg: Message = { 
        sender: "bot", 
        text: data.reply || "I'm sorry, I encountered an issue processing your query. Please try again shortly or contact the admissions helpline." 
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (e) {
      setMessages(prev => [
        ...prev, 
        { sender: "bot", text: "I'm sorry, the connection timed out. Please check your internet connection." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="bg-white w-[350px] sm:w-[380px] h-[500px] rounded-2xl shadow-premium border border-vels-blue/10 flex flex-col overflow-hidden mb-4 animate-float-up">
          
          {/* Header */}
          <div className="bg-vels-blue text-white px-4 py-4 flex justify-between items-center border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-vels-gold flex items-center justify-center text-vels-blue animate-pulse">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-tight flex items-center gap-1">
                  <span>VELS AI Assistant</span>
                  <Sparkles size={12} className="text-vels-gold" />
                </h3>
                <p className="text-[10px] text-white/60">Online & responsive 24/7</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white p-1 hover:bg-white/10 rounded-full"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages List */}
          <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-3 bg-vels-light/50">
            {messages.map((msg, i) => (
              <div 
                key={i}
                className={`flex gap-2 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
              >
                {msg.sender === "bot" && (
                  <div className="w-6 h-6 rounded-full bg-vels-blue flex items-center justify-center text-vels-gold shrink-0 text-[10px]">
                    V
                  </div>
                )}
                <div 
                  className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === "user" 
                      ? "bg-vels-blue text-white rounded-tr-none" 
                      : "bg-white text-vels-blue border border-vels-blue/5 rounded-tl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 max-w-[85%]">
                <div className="w-6 h-6 rounded-full bg-vels-blue flex items-center justify-center text-vels-gold shrink-0 text-[10px]">
                  V
                </div>
                <div className="bg-white text-vels-blue border border-vels-blue/5 p-3 rounded-2xl rounded-tl-none text-xs flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-vels-blue/40 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-vels-blue/40 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-vels-blue/40 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Prompts Grid */}
          <div className="px-4 py-2 border-t border-vels-blue/5 bg-white shrink-0 flex flex-wrap gap-1.5">
            {suggestedQuestions.map((q, i) => (
              <button 
                key={i}
                onClick={() => handleSend(q.query)}
                className="text-[10px] bg-vels-blue/5 hover:bg-vels-blue hover:text-white transition-colors border border-vels-blue/10 px-2 py-1 rounded-full text-vels-blue flex items-center gap-1"
                disabled={loading}
              >
                <HelpCircle size={10} />
                {q.text}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
            className="p-3 border-t border-vels-blue/10 bg-white flex gap-2 shrink-0 items-center"
          >
            <input 
              type="text"
              placeholder="Ask anything about Vels..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full text-xs border border-vels-blue/15 rounded-xl px-3 py-2.5 focus:outline-none focus:border-vels-gold"
              disabled={loading}
            />
            <button 
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="bg-vels-blue hover:bg-vels-navy text-white p-2.5 rounded-xl disabled:opacity-40 transition-colors"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}

      {/* Floating Chat Button Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-vels-blue text-white rounded-full flex items-center justify-center shadow-premium hover:bg-vels-navy transition-transform active:scale-95 border-2 border-vels-gold pulse-gold"
        aria-label="Toggle AI Admissions Chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default Chatbot;
