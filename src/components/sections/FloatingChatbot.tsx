"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";

interface Message {
  sender: "bot" | "user";
  text: string;
}

const quickPrompts = [
  "Tell me about Meganathan",
  "What projects has Meganathan built?",
  "What technologies does Meganathan use?",
  "How can I contact Meganathan?",
];

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I'm Meganathan's AI Assistant. Ask me anything about Meganathan's skills, projects, work experience, or how to get in touch!",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Append User Message
    const updatedMessages = [...messages, { sender: "user" as const, text }];
    setMessages(updatedMessages);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI think delay
    setTimeout(() => {
      let botResponse = "";
      const lowerText = text.toLowerCase();

      if (lowerText.includes("about") || lowerText.includes("who is") || lowerText.includes("background")) {
        botResponse = "Meganathan is a Full Stack Developer at V-Accel AI Dynamic Pvt Ltd (Aug 2025 - Present), with a B.E. in EEE from Priyadarshini Engineering College, Vaniyambadi.";
      } else if (lowerText.includes("project") || lowerText.includes("build") || lowerText.includes("work")) {
        botResponse = "Meganathan has built several featured platforms, including:\n• **AI Resume Builder**: Rewrite bullet points dynamically using generative models.\n• **Neural Agentic Orchestrator**: Multi-agent sandboxed code execution runner.\n• **Distributed Chat Engine**: High-throughput Socket.io websocket messenger.\n\nCheck them out on the [Projects Page](/projects)!";
      } else if (lowerText.includes("tech") || lowerText.includes("use") || lowerText.includes("language") || lowerText.includes("stack")) {
        botResponse = "Meganathan's technical stack includes:\n• **Frontend**: Next.js, React, TypeScript, Tailwind CSS.\n• **Backend**: Node.js, Express.js, REST APIs.\n• **Database**: PostgreSQL, MongoDB, MySQL.\n• **AI**: OpenAI, Gemini API, Prompt Engineering.\n\nFilter and view all details in the [Skills Section](/#skills)!";
      } else if (lowerText.includes("contact") || lowerText.includes("email") || lowerText.includes("touch") || lowerText.includes("reach")) {
        botResponse = `You can contact Meganathan by filling out the form on the [Contact Section](/#contact), emailing **${personalInfo.email}**, or calling **${personalInfo.phoneDisplay}**. Meganathan typically responds in under 24 hours!`;
      } else {
        botResponse = "I'm not fully configured for that specific question, but I can tell you that Meganathan specializes in Next.js, TypeScript, Node.js, and Gemini integrations. Head over to the [About Section](/#about) or [Contact Section](/#contact) for more details!";
      }

      setMessages((prev) => [...prev, { sender: "bot" as const, text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print">
      <AnimatePresence>
        {/* Chat Widget Window */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-[320px] sm:w-[360px] h-[480px] bg-bg-card border border-border-custom rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4 glass-effect"
          >
            {/* Widget Header */}
            <div className="bg-primary p-4 text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center space-x-2.5">
                <div className="p-1.5 bg-white/10 rounded-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight flex items-center gap-1">
                    <span>Portfolio Assistant</span>
                    <Sparkles className="w-3 h-3 text-yellow-300" />
                  </h4>
                  <div className="flex items-center space-x-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-white/80 font-medium">Online</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Conversation Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-base/30">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`p-2 rounded-full border ${
                      msg.sender === "user"
                        ? "bg-primary border-primary text-white"
                        : "bg-bg-card border-border-custom text-text-main"
                    }`}
                  >
                    {msg.sender === "user" ? (
                      <User className="w-3.5 h-3.5" />
                    ) : (
                      <Bot className="w-3.5 h-3.5" />
                    )}
                  </div>

                  <div
                    className={`text-xs p-3 rounded-2xl leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-primary text-white rounded-tr-none"
                        : "bg-bg-card border border-border-custom text-text-main rounded-tl-none shadow-sm"
                    }`}
                  >
                    {msg.text.split("\n").map((para, index) => {
                      // Basic parsing for bold styling in replies
                      const boldParts = para.split("**");
                      const parsedText = boldParts.map((part, pIdx) => {
                        if (pIdx % 2 === 1) {
                          return <strong key={pIdx} className="font-extrabold">{part}</strong>;
                        }
                        // Handle links
                        if (part.includes("[") && part.includes("]")) {
                          const startLinkText = part.indexOf("[");
                          const endLinkText = part.indexOf("]");
                          const startLinkUrl = part.indexOf("(");
                          const endLinkUrl = part.indexOf(")");
                          if (startLinkText !== -1 && endLinkUrl !== -1) {
                            const linkText = part.slice(startLinkText + 1, endLinkText);
                            const linkUrl = part.slice(startLinkUrl + 1, endLinkUrl);
                            return (
                              <React.Fragment key={pIdx}>
                                {part.slice(0, startLinkText)}
                                <a href={linkUrl} className="underline text-blue-500 font-semibold">{linkText}</a>
                                {part.slice(endLinkUrl + 1)}
                              </React.Fragment>
                            );
                          }
                        }
                        return part;
                      });

                      return (
                        <p key={index} className={index > 0 ? "mt-1.5" : ""}>
                          {parsedText}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5 mr-auto max-w-[85%]">
                  <div className="p-2 rounded-full border bg-bg-card border-border-custom">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-bg-card border border-border-custom p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-1 py-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce delay-150" />
                    <div className="w-1.5 h-1.5 rounded-full bg-text-muted animate-bounce delay-300" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts Container */}
            <div className="p-3 border-t border-border-custom flex flex-wrap gap-1.5 bg-bg-card/40">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-[10px] bg-bg-card hover:bg-primary/5 border border-border-custom hover:border-primary text-text-muted hover:text-primary px-2 py-1 rounded-lg transition-colors font-medium cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-border-custom bg-bg-card flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-bg-base text-xs text-text-main px-3 py-2 rounded-xl border border-border-custom focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="p-2 bg-primary hover:bg-primary-hover text-white rounded-xl shadow-md transition-colors"
                aria-label="Send query"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-primary hover:bg-primary-hover text-white flex items-center justify-center shadow-xl shadow-primary/30 cursor-pointer relative"
        aria-label="Toggle Portfolio Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6" />
              {/* Glowing notification badge */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-primary flex items-center justify-center animate-ping" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full border-2 border-primary" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
