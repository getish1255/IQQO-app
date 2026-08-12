import React, { useState } from 'react';
import { useOari } from '../context/OariContext';
import { Sparkles, X, Send, Bot, User, Loader2, Sprout } from 'lucide-react';

export const AiAssistantModal: React.FC = () => {
  const {
    isAiModalOpen,
    setIsAiModalOpen,
    language,
    directorates,
    centers,
    projects,
    technologies
  } = useOari();

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<
    { role: 'user' | 'assistant'; text: string }[]
  >([
    {
      role: 'assistant',
      text:
        language === 'en'
          ? "Ashamaa! I am the Oromia Agricultural Research Institute (IQQO) AI Research Assistant. Ask me anything about crop varieties, livestock breeds, soil lime protocols, coffee diseases, or research programs across our 18 Centers and 10 Directorates."
          : "Ashamaa! Ani Gargaaraa Qorannoo Qonnaa Saayinsii Oromiyaa (IQQO AI) ti. Waa'ee sanyii biqiltuu, beeyladaa, eegumsa biyyee, fi qorannoo qonnaa gaafachuu dandeessu."
    }
  ]);

  if (!isAiModalOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userText = query.trim();
    setQuery('');
    setChatHistory((prev) => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/research-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: userText,
          contextData: {
            directoratesCount: directorates.length,
            centersCount: centers.length,
            sampleProjects: projects.slice(0, 5),
            sampleTechnologies: technologies.slice(0, 5)
          }
        })
      });

      const data = await res.json();
      if (res.ok && data.answer) {
        setChatHistory((prev) => [...prev, { role: 'assistant', text: data.answer }]);
      } else {
        setChatHistory((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: `Apologies, I encountered an issue: ${data.error || 'Server error'}. Please try again.`
          }
        ]);
      }
    } catch (err: any) {
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Connection error: ${err.message || 'Unable to reach AI endpoint'}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-2xl w-full shadow-lg border border-[#E0DBC7] overflow-hidden flex flex-col h-[600px] font-sans">
        {/* Header */}
        <div className="bg-[#3A4028] text-white p-4 flex items-center justify-between border-b border-[#5A5A40] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF9F5]/20 border border-[#FAF9F5]/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#E0DBC7]" />
            </div>
            <div>
              <h3 className="font-light italic text-base text-white font-serif-theme">
                OARI AI Agricultural Research Officer
              </h3>
              <p className="text-[11px] text-[#E0DBC7]">
                Powered by Gemini 2.5 • Afaan Oromoo & English
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAiModalOpen(false)}
            className="p-1.5 rounded-lg text-[#E0DBC7] hover:text-white hover:bg-[#5A5A40] transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Stream */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs bg-[#FAF9F5]">
          {chatHistory.map((msg, i) => (
            <div
              key={i}
              className={`flex items-start gap-2.5 max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white ${
                  msg.role === 'user' ? 'bg-[#3A4028]' : 'bg-[#5A5A40]'
                }`}
              >
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#3A4028] text-white rounded-tr-none'
                    : 'bg-white border border-[#E0DBC7] text-[#2D3319] shadow-2xs rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-[#8A846B] text-xs p-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#527941]" />
              <span>Consulting OARI Agricultural Knowledge Base...</span>
            </div>
          )}
        </div>

        {/* Query Input */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E0DBC7] flex gap-2 shrink-0">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'en'
                ? 'Ask about maize varieties, Boran cattle breeding, lime rates...'
                : 'Gaaffii qorannoo qonnaa dhiyeessaa...'
            }
            className="flex-1 p-2.5 text-xs border border-[#E0DBC7] rounded-xl focus:ring-2 focus:ring-[#5A5A40] focus:outline-none bg-[#FAF9F5]"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-4 py-2.5 bg-[#5A5A40] hover:bg-[#3A4028] disabled:opacity-50 text-white font-bold text-xs rounded-full transition-all shadow-2xs flex items-center gap-1"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

