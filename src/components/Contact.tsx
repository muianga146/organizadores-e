import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contactos" className="py-24 px-6 md:px-12 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-brand-orange/10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-brand-orange font-bold tracking-wider uppercase text-sm mb-4 block">Fale Conosco</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
            Vamos encontrar o <span className="text-brand-blue">match perfeito</span>?
          </h2>
          <p className="text-slate-400 mb-12 text-lg">
            Preencha o formulário ou visite-nos em Matola. Estamos prontos para ajudar você a encontrar o talento ou a vaga ideal.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-blue transition-colors duration-300">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Matola C, Matola</h4>
                <p className="text-slate-400">Endereço: 2CRW+7R Matola</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-orange transition-colors duration-300">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">+258 87 108 0700</h4>
                <p className="text-slate-400">Segunda a Sexta, 8h às 16:30</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-brand-green transition-colors duration-300">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">cleytonbmuianga@gmail.com</h4>
                <p className="text-slate-400">Envie seu CV ou dúvida</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-slate-300">Nome Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-bold text-slate-300">Telefone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                  placeholder="+258..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-bold text-slate-300">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all"
                placeholder="seu@email.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-bold text-slate-300">Mensagem</label>
              <textarea 
                id="message" 
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all resize-none"
                placeholder="Como podemos ajudar?"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-brand-blue hover:bg-brand-blue/90 text-white font-bold rounded-xl shadow-lg shadow-brand-blue/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              Enviar Mensagem <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
