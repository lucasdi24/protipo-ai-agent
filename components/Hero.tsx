import React from 'react';
import { Bot, MessageCircleHeart, ShieldCheck, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white text-gsk-black pb-20 pt-20 lg:pt-32">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gsk-gray to-transparent -z-10"></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-gsk-orange/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 bg-white shadow-sm border border-gray-200 px-4 py-2 rounded-full mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gsk-orange animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-gray-500">GSK Digital Transformation</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-tight text-gsk-black">
            ASISTENTE <br/>
            <span className="text-gsk-orange">ZÓSTER AI</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-500 mb-10 font-light max-w-3xl mx-auto leading-relaxed">
            Automatización inteligente para la concientización médica.<br/>
            Escalabilidad con <span className="font-bold text-gsk-black">Precisión</span> y <span className="font-bold text-gsk-orange">Empatía</span>.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-gray-500 mb-12">
             <div className="flex items-center gap-2 bg-gsk-gray px-4 py-2 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-gsk-orange" />
                <span>Compliance Validado</span>
             </div>
             <div className="flex items-center gap-2 bg-gsk-gray px-4 py-2 rounded-lg">
                <MessageCircleHeart className="w-5 h-5 text-gsk-orange" />
                <span>Tone-of-Voice Configurado</span>
             </div>
             <div className="flex items-center gap-2 bg-gsk-gray px-4 py-2 rounded-lg">
                <Bot className="w-5 h-5 text-gsk-orange" />
                <span>Manychat + Gemini AI</span>
             </div>
          </div>
          
          <div>
            <a href="#simulator" className="group inline-flex items-center gap-3 bg-gsk-orange text-white hover:bg-black font-bold text-lg px-10 py-5 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              <span>PROBAR PROTOTIPO</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;