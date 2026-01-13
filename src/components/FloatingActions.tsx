import { useState } from "react";
import { MessageCircle, Phone, X, Bot, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const FloatingActions = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* Hotline Button */}
        <a
          href="tel:+16474174805"
          className="group relative"
          aria-label="Call us"
        >
          <div className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
            <Phone className="w-6 h-6 text-white" />
          </div>
          {/* Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Call: 647-417-4805
            <div className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-foreground" />
          </div>
          {/* Pulse Animation */}
          <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
        </a>

        {/* AI Chatbot Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="group relative"
          aria-label="Open AI Chat"
        >
          <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 ${
            isChatOpen ? "bg-muted-foreground" : "bg-primary hover:bg-primary-dark"
          }`}>
            {isChatOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Bot className="w-6 h-6 text-primary-foreground" />
            )}
          </div>
          {/* Tooltip */}
          {!isChatOpen && (
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
              Chat with AI Assistant
              <div className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-foreground" />
            </div>
          )}
          {/* Notification Badge */}
          {!isChatOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
              1
            </span>
          )}
        </button>
      </div>

      {/* Chat Window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] transition-all duration-300 transform ${
          isChatOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-background rounded-2xl shadow-2xl border border-border overflow-hidden">
          {/* Chat Header */}
          <div className="bg-primary p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-primary-foreground">Fence Assistant</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-primary-foreground/80">Online now</span>
              </div>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="w-8 h-8 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-secondary/30">
            {/* Bot Message */}
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-background rounded-2xl rounded-tl-sm p-4 max-w-[80%] shadow-sm border border-border">
                <p className="text-foreground text-sm">
                  👋 Hi there! I'm your AI fence assistant. How can I help you today?
                </p>
              </div>
            </div>

            {/* Quick Replies */}
            <div className="pl-11 flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary text-sm rounded-full border border-primary/30 transition-colors">
                Get a free quote
              </button>
              <button className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary text-sm rounded-full border border-primary/30 transition-colors">
                Fence pricing
              </button>
              <button className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary text-sm rounded-full border border-primary/30 transition-colors">
                Service areas
              </button>
              <button className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary text-sm rounded-full border border-primary/30 transition-colors">
                Talk to human
              </button>
            </div>

            {/* Bot Message 2 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-background rounded-2xl rounded-tl-sm p-4 max-w-[80%] shadow-sm border border-border">
                <p className="text-foreground text-sm">
                  You can ask me about:
                </p>
                <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                  <li>• Wood fence styles & pricing</li>
                  <li>• Installation process</li>
                  <li>• Service areas in GTA</li>
                  <li>• Free quote scheduling</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-border bg-background">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 h-11 bg-secondary border-0"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && message.trim()) {
                    // Handle send message
                    setMessage("");
                  }
                }}
              />
              <Button
                className="h-11 w-11 p-0 bg-primary hover:bg-primary-dark"
                disabled={!message.trim()}
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Powered by AI · Response time: instant
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FloatingActions;
