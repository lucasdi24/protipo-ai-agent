import React from 'react';
import { Crosshair, Lightbulb, Shield } from 'lucide-react';

const StrategySection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="uppercase inline-block pb-2 border-b-4 border-gsk-orange text-black font-black text-3xl mb-4">
            Diseño Estratégico
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            El agente está entrenado exclusivamente con contenido validado médicamente por GSK. Su directiva principal es informar y derivar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Card 1: Metas */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-orange-50 rounded-xl group-hover:bg-gsk-orange transition-colors">
                <Crosshair className="w-8 h-8 text-gsk-orange group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-black uppercase tracking-tight">Metas y KPIs</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start p-3 bg-gsk-gray rounded-lg">
                <span className="font-bold text-black min-w-[80px] text-sm uppercase">Meta:</span>
                <span className="text-gray-700 text-sm">Aumentar conocimiento sobre Herpes Zóster.</span>
              </li>
              <li className="flex gap-3 items-start p-3 bg-gsk-gray rounded-lg">
                <span className="font-bold text-black min-w-[80px] text-sm uppercase">Conversión:</span>
                <span className="text-gray-700 text-sm">Redirigir al <strong>Test de Riesgo</strong>.</span>
              </li>
              <li className="flex gap-3 items-start p-3 bg-orange-50 border border-orange-100 rounded-lg">
                <span className="font-bold text-gsk-orange min-w-[80px] text-sm uppercase">Crítico:</span>
                <span className="text-gray-800 text-sm font-medium">100% redirección a consulta médica.</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Contexto */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-orange-50 rounded-xl group-hover:bg-gsk-orange transition-colors">
                <Lightbulb className="w-8 h-8 text-gsk-orange group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-black uppercase tracking-tight">Base de Conocimiento</h3>
            </div>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gsk-orange"></span>
                <p><strong className="text-black">Etiología:</strong> Reactivación del VVZ.</p>
              </div>
              <div className="w-full h-px bg-gray-100"></div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gsk-orange"></span>
                <p><strong className="text-black">Síntomas:</strong> Picazón, dolor, erupción.</p>
              </div>
              <div className="w-full h-px bg-gray-100"></div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-gsk-orange"></span>
                <p><strong className="text-black">Riesgo:</strong> +50 años, Diabetes, Asma, EPOC.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Protocolo de Cumplimiento */}
        <div className="bg-gsk-black text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
           <div className="absolute -top-20 -right-20 w-80 h-80 bg-gsk-orange rounded-full opacity-20 blur-3xl"></div>
           
           <div className="flex flex-col md:flex-row md:items-center gap-4 mb-10 relative z-10">
              <div className="bg-white/10 p-3 rounded-full w-fit">
                <Shield className="w-8 h-8 text-gsk-orange" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-wider">Protocolo de Cumplimiento Médico</h3>
           </div>
           
           <div className="overflow-x-auto relative z-10">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="border-b border-gray-700 text-gsk-orange">
                   <th className="py-4 px-4 font-bold w-1/4 uppercase text-xs tracking-widest">Intención</th>
                   <th className="py-4 px-4 font-bold w-1/3 uppercase text-xs tracking-widest">Acción IA</th>
                   <th className="py-4 px-4 font-bold uppercase text-xs tracking-widest">Mensaje OBLIGATORIO</th>
                 </tr>
               </thead>
               <tbody className="text-gray-300 text-sm">
                 <tr className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                   <td className="py-6 px-4 font-bold text-white">Diagnóstico</td>
                   <td className="py-6 px-4">Reconocer síntomas, citar base.</td>
                   <td className="py-6 px-4 font-medium text-gsk-orange">"Para mayor información, diagnóstico, o tratamiento, consultá con tu médico o médica."</td>
                 </tr>
                 <tr className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                   <td className="py-6 px-4 font-bold text-white">Tratamiento</td>
                   <td className="py-6 px-4"><strong>Negarse</strong> a dar medicación.</td>
                   <td className="py-6 px-4 font-medium text-gsk-orange">"Para mayor información, diagnóstico, o tratamiento, consultá con tu médico o médica."</td>
                 </tr>
                 <tr className="hover:bg-white/5 transition-colors">
                   <td className="py-6 px-4 font-bold text-white">Riesgo Personal</td>
                   <td className="py-6 px-4">Citar factores, redirigir a Test.</td>
                   <td className="py-6 px-4 font-medium text-gsk-orange">"Para mayor información, diagnóstico, o tratamiento, consultá con tu médico o médica."</td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;