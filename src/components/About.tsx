import { motion } from 'framer-motion';
import { Users, Briefcase, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="sobre" className="relative py-24 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-orange font-bold tracking-wider uppercase text-sm mb-4 block">Sobre Nós</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
            A ponte entre o seu talento e o <span className="text-brand-blue">sucesso profissional</span>.
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Somos uma agência moçambicana especializada em recrutamento e seleção para serviços domésticos e profissionais. 
            Não somos apenas uma agência; somos parceiros na construção de carreiras e no crescimento de empresas.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-blue/20 transition-colors">
              <div className="p-3 bg-brand-blue/10 rounded-xl text-brand-blue">
                <Users size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Recrutamento Humanizado</h4>
                <p className="text-sm text-slate-500">Entendemos as necessidades reais de cada pessoa.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-orange/20 transition-colors">
              <div className="p-3 bg-brand-orange/10 rounded-xl text-brand-orange">
                <Briefcase size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Vagas Verificadas</h4>
                <p className="text-sm text-slate-500">Segurança total para quem procura emprego.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="aspect-square rounded-3xl overflow-hidden relative z-10 shadow-2xl shadow-brand-blue/20">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Equipa Organizadora E.I" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="font-bold text-2xl">Matola & Maputo</p>
              <p className="opacity-80">Atuando com excelência</p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
