import React from 'react';
import { Route, Sparkles, Instagram } from 'lucide-react';

const ConfigSection: React.FC = () => {
  return (
    <section className="py-24 bg-gsk-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="uppercase inline-block pb-2 border-b-4 border-gsk-orange text-black font-black text-3xl mb-4">
            Configuración Técnica
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Stack tecnológico: Manychat, Gemini API y Google Cloud.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col h-full group">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-gsk-orange group-hover:bg-gsk-orange group-hover:text-white transition-colors">
              <Route className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-black uppercase tracking-tight">Reconocimiento de Intención</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
              Clasificación automática de lenguaje natural para detectar si el usuario busca diagnóstico, riesgo o info general.
            </p>
            {/* Removed font-mono, using font-sans (Poppins) but styled to look structural */}
            <div className="bg-gsk-gray p-4 rounded-lg text-xs text-gray-500 border border-gray-200">
              <div className="mb-1 text-gsk-orange font-bold">Detected Intent:</div>
              <div className="font-medium">> SYMPTOMS_DIAGNOSIS</div>
              <div className="font-medium">> RISK_ASSESSMENT</div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col h-full group">
             <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center mb-6 text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
              <Instagram className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-black uppercase tracking-tight">Social Growth</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
              Detección de palabras clave en comentarios (ej: "RIESGO") para iniciar conversación proactiva.
            </p>
            <ul className="text-xs text-gray-500 space-y-3 bg-gsk-gray p-4 rounded-lg border border-gray-200">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                Auto "Me gusta" al comentario.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                DM automático invitando al Test.
              </li>
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 flex flex-col h-full group">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-gsk-orange group-hover:bg-gsk-orange group-hover:text-white transition-colors">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold mb-3 text-black uppercase tracking-tight">Text Improver</h3>
            <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
              Afinación de tono para garantizar empatía sin perder la precisión clínica y la rigurosidad científica.
            </p>
            <div className="italic text-gray-500 text-xs border-l-2 border-gsk-orange pl-4 py-1">
              "Mantener un tono empático, sensible al miedo. Evitar jerga excesiva."
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ConfigSection;