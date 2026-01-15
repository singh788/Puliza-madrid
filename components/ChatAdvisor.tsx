
import React, { useState, useRef, useEffect } from 'react';
import { getAIAdvisorResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface ChatAdvisorProps {
  onContactClick: (e: React.MouseEvent) => void;
}

const ChatAdvisor: React.FC<ChatAdvisorProps> = ({ onContactClick }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const QUICK_QUESTIONS = [
    "¿Cómo gestionáis la logística ZBE?",
    "¿Qué maquinaria utilizáis?",
    "¿Cuáles son los plazos de entrega?",
    "¿Precios por m²?"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string = input) => {
    const finalInput = textToSend.trim();
    if (!finalInput || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: finalInput };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getAIAdvisorResponse(messages, finalInput);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[500px] bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
          <div>
            <h3 className="font-bold text-sm">Asesor Pulizia (Demo)</h3>
            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Respuestas Automáticas</p>
          </div>
        </div>
        {messages.length > 0 && (
          <button 
            onClick={resetChat}
            className="text-[10px] font-bold bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-full transition transform hover:scale-105 active:scale-95"
          >
            NUEVA CONSULTA
          </button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50">
        {messages.length === 0 && (
          <div className="text-center py-6">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"/></svg>
            </div>
            <p className="text-slate-500 text-sm font-medium mb-6">Prueba nuestro asesor de logística interactivo:</p>
            
            <div className="grid grid-cols-1 gap-2">
              {QUICK_QUESTIONS.map((q, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="text-left px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50 transition shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'user' 
              ? 'bg-blue-600 text-white rounded-tr-none shadow-md shadow-blue-100' 
              : 'bg-white text-slate-800 shadow-sm border border-gray-200 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex gap-1">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}

        {messages.length > 0 && !isLoading && (
           <div className="flex flex-col items-center gap-3 pt-4">
              <button 
                onClick={resetChat}
                className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Volver al inicio / Nueva pregunta
              </button>
              <button 
                onClick={onContactClick}
                className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest"
              >
                O solicitar presupuesto real
              </button>
           </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escribe palabra clave (logística...)"
            className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition disabled:opacity-50 shadow-lg shadow-blue-200"
          >
            <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAdvisor;
