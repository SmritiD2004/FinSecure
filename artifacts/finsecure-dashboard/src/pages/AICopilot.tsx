import React, { useState, useRef, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, Input, Button } from "@/components/ui";
import { Bot, Send, User, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string | React.ReactNode;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Why is Rajiv Mehta flagged?"
  },
  {
    id: "2",
    role: "ai",
    content: (
      <div className="space-y-2">
        <p>Based on behavioral analysis, <strong>Rajiv Mehta</strong> (Risk Score: 89) shows 3 critical anomalies:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Login at 02:14 AM — 23x above baseline (usual: 09:00-18:00)</li>
          <li>Downloaded 4.2GB of customer data — 23x usual 180MB</li>
          <li>Accessed 14 different systems in 1 session — usual: 3 systems.</li>
        </ul>
        <p className="text-destructive font-semibold mt-2">Recommendation: Immediate investigation and temporary access restriction.</p>
      </div>
    )
  },
  {
    id: "3",
    role: "user",
    content: "Show strongest evidence"
  },
  {
    id: "4",
    role: "ai",
    content: (
      <div className="space-y-2">
        <p>Top evidence for Rajiv Mehta:</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li><strong>Data exfiltration signal:</strong> 4.2GB download at 02:17 AM targeted customer PII database.</li>
          <li><strong>Lateral movement:</strong> 14 systems accessed within 47 minutes — pattern consistent with reconnaissance.</li>
          <li><strong>Off-hours access:</strong> login frequency at 2AM is 23 standard deviations above peer group baseline.</li>
        </ol>
      </div>
    )
  }
];

const quickPrompts = [
  "Why is this user flagged?",
  "Show strongest evidence",
  "What action should I take?",
  "Compare with cluster baseline"
];

export default function AICopilot() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMsg: Message = { id: Date.now().toString(), role: "user", content: inputValue };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: "I have analyzed your request. The security models indicate a 94% confidence that this behavior deviates from standard operational protocols. Generating a Suspicious Activity Report (SAR) is highly recommended."
      }]);
    }, 1500);
  };

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-8rem)]">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            AI Copilot <Sparkles className="w-6 h-6 text-primary" />
          </h1>
          <p className="text-muted-foreground mt-1">Investigative assistant powered by LLM threat models</p>
        </div>

        <Card className="flex-1 flex flex-col border-border/50 shadow-sm overflow-hidden bg-card">
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-background/50 to-transparent">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground border border-border/50'
                  }`}>
                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                      : 'bg-card border border-border/50 text-foreground rounded-tl-sm'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4 max-w-[80%]">
                  <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground border border-border/50 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="p-4 rounded-2xl bg-card border border-border/50 rounded-tl-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-75"></span>
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-150"></span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border/50 bg-background/50">
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
              {quickPrompts.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => setInputValue(prompt)}
                  className="whitespace-nowrap px-4 py-1.5 bg-card border border-border rounded-full text-xs font-medium hover:bg-primary/5 hover:border-primary/30 transition-colors text-muted-foreground hover:text-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <div className="relative flex items-center">
              <Input 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask the Copilot to analyze logs, suggest actions, or summarize threats..."
                className="pr-14 rounded-full bg-card h-12 text-base shadow-sm border-border/50"
              />
              <Button 
                onClick={handleSend}
                size="icon" 
                className="absolute right-1 top-1 h-10 w-10 rounded-full"
                disabled={!inputValue.trim() || isTyping}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
