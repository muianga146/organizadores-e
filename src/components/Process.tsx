import { motion } from 'framer-motion';
import { Search, UserCheck, MessageSquare, Handshake, Star } from 'lucide-react';

const steps = [
  { icon: Search, title: "Recebemos sua necessidade", desc: "Entendemos o perfil ideal." },
  { icon: UserCheck, title: "Selecionamos candidatos", desc: "Triagem rigorosa." },
  { icon: MessageSquare, title: "Entrevistamos", desc: "Avaliação de competências." },
  { icon: Handshake, title: "Apresentamos matches", desc: "Escolha o melhor." },
  { icon: Star, title: "Acompanhamento", desc: "Suporte pós-colocação." },
];

export default function Process() {
  return (
    <section id="processo" className="py-24 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Como Funciona
          </motion.h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Um processo simples, transparente e eficiente para garantir a melhor contratação.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 hidden md:block" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-brand-orange -translate-y-1/2 hidden md:block origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="w-16 h-16 bg-white border-4 border-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:border-brand-orange transition-colors duration-500 shadow-lg group-hover:shadow-brand-orange/20 z-10 relative">
                  <step.icon className="text-slate-400 group-hover:text-brand-orange transition-colors duration-300" size={28} />
                  <div className="absolute inset-0 bg-brand-orange/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
