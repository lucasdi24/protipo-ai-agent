import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, RotateCcw, AlertCircle, ThumbsUp, ThumbsDown, Instagram, Globe, MessageCircle } from 'lucide-react';
import { ChatMessage, Scenario, ScenarioType, Feedback, ChannelType } from '../types';
import { SCENARIOS } from '../constants';
import { sendMessageToAgent } from '../services/geminiService';

const SimulatorSection: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeChannel, setActiveChannel] = useState<ChannelType>(ChannelType.WEB);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    // Artificial delay to simulate thinking process
    const thinkingTime = 1500; // 1.5 seconds

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Call API concurrently with the delay
      const [responseText] = await Promise.all([
        sendMessageToAgent(text, history),
        new Promise(resolve => setTimeout(resolve, thinkingTime))
      ]);
      
      const aiMsg: ChatMessage = { 
        role: 'model', 
        text: responseText || "Lo siento, hubo un error procesando tu solicitud.",
        feedback: { helpful: null, comment: '', submitted: false }
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Error de conexión con el agente simulado." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleScenarioClick = (scenario: Scenario) => {
    setActiveChannel(scenario.channel);
    setMessages([]); // Clear previous chat
    // Small timeout to allow UI to switch channel visual before adding message
    setTimeout(() => {
      handleSendMessage(scenario.prompt);
    }, 100);
  };

  const handleReset = () => {
    setMessages([]);
    setInputValue('');
  };

  // Feedback Handlers
  const handleHelpful = (index: number, isHelpful: boolean) => {
    setMessages(prev => prev.map((msg, i) => {
      if (i === index && msg.feedback) {
        return { ...msg, feedback: { ...msg.feedback, helpful: isHelpful } };
      }
      return msg;
    }));
  };

  const handleCommentChange = (index: number, comment: string) => {
    setMessages(prev => prev.map((msg, i) => {
      if (i === index && msg.feedback) {
        return { ...msg, feedback: { ...msg.feedback, comment } };
      }
      return msg;
    }));
  };

  const handleSubmitFeedback = (index: number) => {
    setMessages(prev => prev.map((msg, i) => {
      if (i === index && msg.feedback) {
        return { ...msg, feedback: { ...msg.feedback, submitted: true } };
      }
      return msg;
    }));
  };

  // Render Helpers
  const renderChannelIcon = () => {
    switch (activeChannel) {
      case ChannelType.IG_COMMENT:
      case ChannelType.IG_DM:
        return <Instagram className="w-6 h-6 text-white" />;
      case ChannelType.WEB:
      default:
        return <Globe className="w-6 h-6 text-white" />;
    }
  };

  const renderChannelName = () => {
    switch (activeChannel) {
      case ChannelType.IG_COMMENT: return "Instagram Comentarios";
      case ChannelType.IG_DM: return "Instagram Direct";
      case ChannelType.WEB: return "Web Chat Asistente Zóster";
      default: return "Chat";
    }
  };

  const isInstagram = activeChannel === ChannelType.IG_DM || activeChannel === ChannelType.IG_COMMENT;

  return (
    <section id="simulator" className="py-20 bg-white text-black min-h-screen flex flex-col justify-center border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <span className="inline-block py-1 px-3 bg-gsk-orange text-white text-xs font-black tracking-wider mb-4 uppercase rounded-full">
            Live Demo
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-gsk-black mb-4">Prototipo de Simulación</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-light">
            Selecciona un escenario de la izquierda para ver cómo el agente adapta su comportamiento al canal.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 max-w-6xl mx-auto h-[800px] shadow-2xl rounded-2xl overflow-hidden border border-gray-200 bg-white">
          
          {/* Left Panel: Scenarios */}
          <div className="lg:col-span-4 bg-gray-50 p-6 border-r border-gray-200 flex flex-col h-full">
            <h3 className="text-xs font-bold mb-6 text-gray-400 uppercase tracking-widest">Escenarios de Prueba</h3>
            <div className="space-y-3 overflow-y-auto flex-grow pr-2 custom-scrollbar">
              {SCENARIOS.map((scenario) => (
                <button
                  key={scenario.id}
                  onClick={() => handleScenarioClick(scenario)}
                  disabled={isLoading}
                  className={`w-full text-left p-5 transition-all group rounded-xl border-2 ${
                    activeChannel === scenario.channel 
                    ? 'bg-white border-gsk-orange shadow-md' 
                    : 'bg-white border-transparent hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className={`font-bold text-sm uppercase transition-colors ${activeChannel === scenario.channel ? 'text-gsk-orange' : 'text-gray-700'}`}>
                        {scenario.label}
                    </span>
                    {scenario.channel === ChannelType.WEB && <Globe className={`w-4 h-4 ${activeChannel === scenario.channel ? 'text-gsk-orange' : 'text-gray-400'}`} />}
                    {(scenario.channel === ChannelType.IG_DM || scenario.channel === ChannelType.IG_COMMENT) && <Instagram className="w-4 h-4 text-pink-500" />}
                  </div>
                  <p className="text-gray-500 text-xs mb-3 leading-relaxed">{scenario.description}</p>
                </button>
              ))}
            </div>
             <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-400">
                <div className="flex items-start gap-2">
                   <AlertCircle className="w-4 h-4 text-gsk-orange shrink-0" />
                   <p>Entorno controlado. Respuestas generadas por IA.</p>
                </div>
            </div>
          </div>

          {/* Right Panel: Dynamic Interface */}
          <div className={`lg:col-span-8 flex flex-col relative h-full overflow-hidden ${
             isInstagram ? 'bg-black text-white' : 'bg-white text-black'
          }`}>
            
            {/* Header Area */}
            <div className={`p-4 border-b flex justify-between items-center z-10 shadow-sm ${
              isInstagram 
                ? 'bg-black border-gray-800 text-white' 
                : 'bg-white border-gray-100 text-black'
            }`}>
              <div className="flex items-center gap-3">
                {activeChannel !== ChannelType.IG_COMMENT ? (
                   <div className={`w-10 h-10 flex items-center justify-center rounded-full shadow-sm ${isInstagram ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500' : 'bg-gsk-orange'}`}>
                      {renderChannelIcon()}
                   </div>
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full p-[2px]">
                     <div className="bg-white w-full h-full rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-black" />
                     </div>
                  </div>
                )}
                
                <div>
                  <h4 className="font-bold uppercase tracking-wide text-sm">
                    {renderChannelName()}
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isInstagram ? 'bg-green-500' : 'bg-gsk-orange'}`}></span>
                    <span className="text-[10px] opacity-70">En línea</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={handleReset}
                className="p-2 opacity-50 hover:opacity-100 transition-opacity"
                title="Reiniciar chat"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className={`flex-grow p-4 md:p-6 overflow-y-auto space-y-6 custom-scrollbar ${
               activeChannel === ChannelType.IG_COMMENT ? 'bg-white' : (isInstagram ? 'bg-[#121212]' : 'bg-white')
            }`}>
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center opacity-30">
                  <MessageCircle className={`w-16 h-16 mb-4 ${isInstagram ? 'text-white' : 'text-gsk-orange'}`} />
                  <p className="uppercase font-bold tracking-widest text-sm text-center">
                    Selecciona un escenario<br/>para iniciar la simulación
                  </p>
                </div>
              )}
              
              {messages.map((msg, idx) => {
                // RENDER LOGIC FOR INSTAGRAM COMMENTS
                if (activeChannel === ChannelType.IG_COMMENT) {
                  return (
                    <div key={idx} className="animate-fade-in mb-6 text-black">
                      <div className="flex gap-3">
                         <div className="flex-shrink-0">
                           {msg.role === 'user' ? (
                             <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                               <User className="w-4 h-4 text-gray-500" />
                             </div>
                           ) : (
                             <div className="w-8 h-8 bg-gsk-orange rounded-full flex items-center justify-center border-2 border-white">
                               <Bot className="w-4 h-4 text-white" />
                             </div>
                           )}
                         </div>
                         <div className="flex-grow">
                            <p className="text-sm">
                              <span className="font-bold mr-2">{msg.role === 'user' ? 'usuario_demo' : 'hablemosdezoster'}</span>
                              <span className="text-gray-800">{msg.text}</span>
                            </p>
                            <div className="flex gap-4 mt-2 text-xs text-gray-400 font-medium">
                              <span>2 min</span>
                              {msg.role === 'user' ? (
                                <span>Responder</span>
                              ) : (
                                <span className="text-gsk-orange">Autor</span>
                              )}
                            </div>

                            {/* Feedback inside comment thread */}
                            {msg.role === 'model' && msg.feedback && (
                              <div className="mt-3 p-3 bg-gray-50 border-l-2 border-gsk-orange rounded-r-md">
                                {!msg.feedback.submitted ? (
                                  <div className="space-y-2">
                                    <p className="text-xs font-semibold text-gray-500">¿Resolvimos tu duda?</p>
                                    <div className="flex gap-2">
                                      <button 
                                        onClick={() => handleHelpful(idx, true)}
                                        className={`flex items-center gap-1 px-3 py-1 rounded text-xs border ${msg.feedback.helpful === true ? 'bg-gsk-orange text-white border-gsk-orange' : 'border-gray-300 text-gray-500 hover:border-gsk-orange'}`}
                                      >
                                        <ThumbsUp className="w-3 h-3" /> Sí
                                      </button>
                                      <button 
                                        onClick={() => handleHelpful(idx, false)}
                                        className={`flex items-center gap-1 px-3 py-1 rounded text-xs border ${msg.feedback.helpful === false ? 'bg-black text-white border-black' : 'border-gray-300 text-gray-500 hover:border-black'}`}
                                      >
                                        <ThumbsDown className="w-3 h-3" /> No
                                      </button>
                                    </div>
                                    
                                    {msg.feedback.helpful !== null && (
                                      <div className="animate-slide-down pt-2">
                                        <textarea
                                            value={msg.feedback.comment}
                                            onChange={(e) => handleCommentChange(idx, e.target.value)}
                                            placeholder="¿Necesitás algo más?"
                                            className="w-full text-xs p-2 bg-white border border-gray-300 rounded mb-2 h-16 focus:outline-none focus:border-gsk-orange text-black placeholder-gray-400"
                                        />
                                        <button 
                                          onClick={() => handleSubmitFeedback(idx)}
                                          className="text-xs bg-gsk-orange text-white px-3 py-1.5 rounded font-bold uppercase hover:bg-black transition-colors"
                                        >
                                          Enviar
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <div className="text-xs text-gsk-orange font-bold">✓ Feedback enviado</div>
                                )}
                              </div>
                            )}
                         </div>
                      </div>
                    </div>
                  );
                }

                // RENDER LOGIC FOR CHAT (WEB / DM)
                return (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                    <div className={`flex gap-3 max-w-[90%] md:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      
                      {/* Avatar */}
                      <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full ${
                        msg.role === 'user' 
                          ? 'bg-gray-300' 
                          : (isInstagram ? 'bg-pink-600' : 'bg-gsk-orange')
                      }`}>
                        {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                      </div>

                      {/* Message Bubble */}
                      <div className="flex flex-col w-full">
                        <div className={`p-4 text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                          msg.role === 'user' 
                            ? (isInstagram 
                                ? 'bg-[#3797f0] text-white rounded-2xl rounded-tr-sm' 
                                : 'bg-gsk-black text-white rounded-2xl rounded-tr-sm')
                            : (isInstagram 
                                ? 'bg-[#262626] text-white rounded-2xl rounded-tl-sm' 
                                : 'bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm')
                        }`}>
                          {msg.text}

                          {/* Feedback UI inside model message */}
                          {msg.role === 'model' && msg.feedback && (
                            <div className={`mt-6 pt-4 border-t ${isInstagram ? 'border-gray-700' : 'border-gray-200'}`}>
                              {!msg.feedback.submitted ? (
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isInstagram ? 'text-gray-400' : 'text-gray-400'}`}>
                                      ¿Resolvimos tu duda?
                                    </span>
                                  </div>
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleHelpful(idx, true)}
                                      className={`flex-1 py-2 text-xs font-bold border rounded transition-colors flex items-center justify-center gap-2 ${
                                        msg.feedback.helpful === true 
                                        ? 'bg-gsk-orange border-gsk-orange text-white' 
                                        : (isInstagram ? 'border-gray-600 text-gray-400 hover:text-white' : 'border-gray-300 text-gray-500 hover:border-gsk-orange hover:text-gsk-orange')
                                      }`}
                                    >
                                      <ThumbsUp className="w-3 h-3" /> Sí
                                    </button>
                                    <button
                                      onClick={() => handleHelpful(idx, false)}
                                      className={`flex-1 py-2 text-xs font-bold border rounded transition-colors flex items-center justify-center gap-2 ${
                                        msg.feedback.helpful === false
                                        ? 'bg-black border-black text-white' 
                                        : (isInstagram ? 'border-gray-600 text-gray-400 hover:text-white' : 'border-gray-300 text-gray-500 hover:border-black hover:text-black')
                                      }`}
                                    >
                                      <ThumbsDown className="w-3 h-3" /> No
                                    </button>
                                  </div>
                                  
                                  {msg.feedback.helpful !== null && (
                                    <div className="animate-slide-down space-y-2">
                                      <p className="text-[10px] text-gray-400">¿Necesitás algo más?</p>
                                      <div className="flex gap-2">
                                        <input
                                          type="text"
                                          value={msg.feedback.comment}
                                          onChange={(e) => handleCommentChange(idx, e.target.value)}
                                          placeholder="Escribe tu consulta adicional..."
                                          className={`flex-grow text-xs p-2 rounded focus:outline-none border ${
                                            isInstagram 
                                              ? 'bg-[#121212] border-gray-700 text-white placeholder-gray-600' 
                                              : 'bg-white border-gray-300 text-black placeholder-gray-400'
                                          }`}
                                        />
                                        <button
                                          onClick={() => handleSubmitFeedback(idx)}
                                          className="text-xs bg-gsk-orange hover:bg-black text-white font-bold p-2 rounded transition-colors"
                                        >
                                          <Send className="w-4 h-4" />
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <div className="flex items-center gap-2 bg-green-50 p-2 rounded border border-green-100">
                                  <span className="text-xs font-bold uppercase tracking-wide text-gsk-orange">
                                    ✓ Gracias por tu respuesta
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Thinking Indicator */}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  {activeChannel === ChannelType.IG_COMMENT ? (
                    <div className="flex gap-3 ml-11">
                       <span className="text-xs text-gray-500 italic">Asistente Zóster está escribiendo...</span>
                    </div>
                  ) : (
                    <div className="flex gap-3 max-w-[75%]">
                       <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full ${isInstagram ? 'bg-pink-600' : 'bg-gsk-orange'}`}>
                          <Bot className="w-5 h-5 text-white" />
                       </div>
                       <div className={`p-4 rounded-2xl rounded-tl-sm flex items-center gap-1 ${
                          isInstagram ? 'bg-[#262626]' : 'bg-gray-100'
                       }`}>
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing"></span>
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing delay-100"></span>
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing delay-200"></span>
                       </div>
                    </div>
                  )}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className={`p-4 border-t ${
              isInstagram 
                ? 'bg-black border-gray-800' 
                : 'bg-white border-gray-100'
            }`}>
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
                className="relative flex items-center gap-2"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isInstagram ? 'bg-gray-800' : 'bg-gray-200'
                }`}>
                   <User className={`w-4 h-4 ${isInstagram ? 'text-gray-400' : 'text-gray-500'}`} />
                </div>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={activeChannel === ChannelType.IG_COMMENT ? "Añade un comentario..." : "Envía un mensaje..."}
                  className={`w-full py-3 pl-4 pr-12 focus:outline-none rounded-full border ${
                    isInstagram 
                      ? 'bg-gray-900 text-white border-gray-800 focus:border-gray-700 placeholder-gray-500' 
                      : 'bg-gray-50 text-black border-gray-200 focus:border-gsk-orange placeholder-gray-400'
                  }`}
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className={`absolute right-2 p-2 rounded-full transition-colors disabled:opacity-50 ${
                     isInstagram 
                      ? 'text-blue-500 hover:bg-gray-800 disabled:text-gray-600' 
                      : 'text-gsk-orange hover:bg-gray-100 disabled:text-gray-300'
                  }`}
                >
                  {activeChannel === ChannelType.IG_COMMENT ? <span className="text-sm font-bold">Publicar</span> : <Send className="w-5 h-5" />}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SimulatorSection;