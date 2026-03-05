import { motion } from 'framer-motion';
import { Home, Shield, Sprout, Car, User, Baby, Sparkles, MoreHorizontal } from 'lucide-react';

const services = [
  { icon: Home, title: "Secretárias do Lar", color: "bg-pink-100 text-pink-600" },
  { icon: Shield, title: "Vigilantes / Guardas", color: "bg-slate-100 text-slate-600" },
  { icon: Sprout, title: "Jardineiros", color: "bg-green-100 text-green-600" },
  { icon: Car, title: "Motoristas", color: "bg-blue-100 text-blue-600" },
  { icon: User, title: "Diaristas", color: "bg-orange-100 text-orange-600" },
  { icon: Baby, title: "Babás", color: "bg-purple-100 text-purple-600" },
  { icon: Sparkles, title: "Empregadas Domésticas", color: "bg-yellow-100 text-yellow-600" },
  { icon: MoreHorizontal, title: "Outros Serviços", color: "bg-gray-100 text-gray-600" },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 px-6 md:px-12 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span 
            className="text-brand-blue font-bold tracking-wider uppercase text-sm mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Nossas Áreas
          </motion.span>
          <motion.h2 
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            O Que Organizamos para Si
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300`}>
                <service.icon size={28} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Profissionais qualificados e verificados.
              </p>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-brand-orange transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
