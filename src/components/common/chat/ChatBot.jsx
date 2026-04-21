"use client";

import { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, 
  X, 
  RefreshCcw, 
  Send, 
  User, 
  Bot, 
  Phone, 
  Mail,
  CheckCircle2,
  AlertCircle,
  ChevronRight
} from "lucide-react";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import { gsap } from "gsap";

const services = ["Interior Fit-out Enquiry", "Interior Design Enquiry"];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  
  const chatWindowRef = useRef(null);
  const messagesEndRef = useRef(null);
  const chatLauncherRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "Chat Bot",
    service: "",
    name: "",
    phone: "",
    email: "",
  });

  /* ---------- ANIMATIONS ---------- */
  useEffect(() => {
    if (open) {
      gsap.fromTo(chatWindowRef.current, 
        { opacity: 0, scale: 0.8, y: 50, transformOrigin: "bottom right" },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
      );
    }
  }, [open]);

  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = document.querySelector(".message-bubble:last-child");
      if (lastMsg) {
        gsap.fromTo(lastMsg, 
          { opacity: 0, y: 10, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.3 }
        );
      }
      scrollToBottom();
    }
  }, [messages, typing]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------- BOT MESSAGE ---------- */
  const botReply = (text, delay = 800) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((p) => [...p, { from: "bot", text }]);
    }, delay);
  };

  /* ---------- RESET CHAT ---------- */
  const resetChat = () => {
    setMessages([]);
    setInput("");
    setStep(0);
    setFormData({ service: "", name: "", phone: "", email: "" });

    setTimeout(() => {
      botReply("👋 Hi, I’m your Westline Assistant");
      setTimeout(() => {
        botReply("How can we help you today? Please select a service to begin.");
      }, 1000);
    }, 400);
  };

  /* ---------- OPEN ---------- */
  useEffect(() => {
    if (open) resetChat();
  }, [open]);

  /* ---------- SERVICE ---------- */
  const handleServiceSelect = (service) => {
    setMessages((p) => [...p, { from: "user", text: service }]);
    setFormData((f) => ({ ...f, service }));
    setStep(1);
    botReply("Great choice! May I know your name?");
  };

  /* ---------- SEND INPUT ---------- */
  const sendInput = () => {
    if (!input.trim()) return;
    const value = input.trim();
    setInput("");
    setMessages((p) => [...p, { from: "user", text: value }]);

    if (step === 1) {
      setFormData((f) => ({ ...f, name: value }));
      setStep(2);
      botReply(`Nice to meet you, ${value}! 📞 What's your phone number?`);
      return;
    }

    if (step === 2) {
      if (!/^[0-9]{7,15}$/.test(value)) {
        botReply("❌ Hmm, that doesn't look like a valid phone number. Please try again.");
        return;
      }
      setFormData((f) => ({ ...f, phone: value }));
      setStep(3);
      botReply("Got it! And lastly, what's your email address? ✉️");
      return;
    }

    if (step === 3) {
      if (!/^\S+@\S+\.\S+$/.test(value)) {
        botReply("❌ Please provide a valid email address so we can reach you.");
        return;
      }
      const finalData = { ...formData, email: value };
      setFormData(finalData);
      setStep(4);
      sendEmail(finalData);
    }
  };

  /* ---------- EMAIL ---------- */
  const sendEmail = async (data) => {
    botReply("Thank you! I'm submitting your enquiry now...");
    try {
      await emailjs.send(
        "service_st9nhbc",
        "template_lukwwlj",
        data,
        "_6yjPxJySsbXQcHPE"
      );
      botReply("✅ Success! Our team has received your enquiry and will contact you shortly. Have a wonderful day!");
    } catch {
      botReply("❌ Oh no, something went wrong while sending. Please try again or contact us directly at info@westlinets.com");
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        ref={chatLauncherRef}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[10000] group flex items-center justify-center"
        aria-label="Open chat"
      >
        <div className="absolute inset-0 bg-[#8a00b3] rounded-full blur-md opacity-40 group-hover:opacity-70 transition-opacity animate-pulse"></div>
        <div className="relative w-14 h-14 bg-[#8a00b3] rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-110 active:scale-95 duration-300">
          {open ? <X size={24} /> : <MessageSquare size={24} />}
        </div>
      </button>

      {open && (
        <div 
          ref={chatWindowRef}
          className="fixed bottom-24 right-6 z-[10000] w-[90vw] sm:w-[380px] h-[580px] max-h-[70vh] flex flex-col rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/20 backdrop-blur-xl bg-white/85"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#8a00b3] to-[#a100d1] p-5 flex justify-between items-center text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full border-2 border-white/30 overflow-hidden bg-white shadow-inner">
                  <Image
                    src="/assets/images/common/avatar_chatbot.png"
                    width={40}
                    height={40}
                    alt="bot"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-[#8a00b3] rounded-full"></div>
              </div>
              <div>
                <h3 className="text-sm font-bold font-primary tracking-tight">Westline Assistant</h3>
                <p className="text-[10px] opacity-80 uppercase tracking-widest font-secondary font-medium">Online • Responds fast</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={resetChat} 
                className="hover:rotate-180 transition-transform duration-500 opacity-70 hover:opacity-100"
                title="Reset Chat"
              >
                <RefreshCcw size={18} />
              </button>
              <button 
                onClick={() => setOpen(false)} 
                className="opacity-70 hover:opacity-100 transition-opacity"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-hide bg-gradient-to-b from-transparent to-gray-50/50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-3 items-end message-bubble ${
                  m.from === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.from === "bot" && (
                  <div className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Bot size={16} className="text-[#8a00b3]" />
                  </div>
                )}
                
                <div
                  className={`px-5 py-3 rounded-2xl text-[15px] leading-relaxed break-words font-secondary ${
                    m.from === "bot"
                      ? "bg-white/70 backdrop-blur-sm text-gray-800 rounded-bl-none shadow-sm border border-white/50 max-w-[85%]"
                      : "bg-[#8a00b3] text-white rounded-br-none shadow-md max-w-[80%]"
                  }`}
                >
                  {m.text}
                </div>

                {m.from === "user" && (
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <User size={16} className="text-gray-600" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {typing && (
              <div className="flex gap-3 items-end">
                <div className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Bot size={16} className="text-[#8a00b3]" />
                </div>
                <div className="bg-white/70 backdrop-blur-sm px-4 py-3 rounded-2xl rounded-bl-none border border-white/50 shadow-sm">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-[#8a00b3] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-[#8a00b3] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-[#8a00b3] rounded-full animate-bounce"></div>
                  </div>
                </div>
              </div>
            )}

            {/* Service Selection Buttons */}
            {step === 0 && !typing && (
              <div className="ml-11 space-y-2.5 pt-2 animate-slideUp">
                {services.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleServiceSelect(s)}
                    className="w-full text-left bg-white border border-gray-100 hover:border-[#8a00b3] hover:bg-[#8a00b3]/5 text-gray-700 hover:text-[#8a00b3] px-5 py-3.5 rounded-xl text-[14px] font-medium transition-all group flex justify-between items-center shadow-sm hover:shadow-md"
                  >
                    {s}
                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300" />
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-4 bg-white/50 backdrop-blur-md border-t border-gray-100">
            {step > 0 && step < 4 ? (
              <form 
                onSubmit={(e) => { e.preventDefault(); sendInput(); }}
                className="flex items-center gap-2 group"
              >
                <div className="flex-1 relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#8a00b3] transition-colors">
                    {step === 1 && <User size={16} />}
                    {step === 2 && <Phone size={16} />}
                    {step === 3 && <Mail size={16} />}
                  </div>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      step === 1 ? "Enter your name..." : 
                      step === 2 ? "Enter phone number..." : 
                      "Enter email address..."
                    }
                    className="w-full bg-white border border-gray-200 group-focus-within:border-[#8a00b3] rounded-2xl pl-11 pr-4 py-3 text-[14px] outline-none transition-all shadow-sm font-secondary"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-12 h-12 rounded-2xl bg-[#8a00b3] hover:bg-[#a100d1] flex items-center justify-center text-white shadow-lg shadow-[#8a00b3]/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
                >
                  <Send size={20} />
                </button>
              </form>
            ) : (
              <div className="text-center py-2">
                <p className="text-[11px] text-gray-400 font-secondary font-medium tracking-tight">
                  {step === 4 ? "Session archived" : "Powered by Westline Technical Services"}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
