import { motion } from 'framer-motion';
import { MapPin, DollarSign, Clock, ArrowRight } from 'lucide-react';

const jobs = [
  {
    title: "Empregada Doméstica",
    location: "Matola C",
    salary: "Negociável",
    type: "Tempo Inteiro",
    tags: ["Limpeza", "Cozinha", "Engomadoria"]
  },
  {
    title: "Motorista Particular",
    location: "Maputo Cidade",
    salary: "12.000 MT",
    type: "Tempo Inteiro",
    tags: ["Carta Profissional", "Experiência"]
  },
  {
    title: "Babá (Interna)",
    location: "Matola Rio",
    salary: "8.000 MT",
    type: "Interna",
    tags: ["Cuidado Infantil", "Referências"]
  }
];

export default function Jobs() {
  return (
    <section id="vagas" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-brand-orange font-bold tracking-wider uppercase text-sm mb-4 block">Oportunidades</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
              Vagas Abertas Agora
            </h2>
          </div>
          <a href="#contactos" className="text-brand-blue font-bold hover:underline flex items-center gap-2">
            Ver todas as vagas <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              className="group bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-brand-blue/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-blue/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between items-start mb-6">
                <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-brand-blue border border-brand-blue/10">
                  {job.type}
                </span>
                <span className="text-slate-400 text-xs">Há 2 dias</span>
              </div>
              
              <h3 className="font-bold text-xl text-slate-900 mb-4 group-hover:text-brand-blue transition-colors">
                {job.title}
              </h3>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <MapPin size={18} className="text-slate-400" />
                  {job.location}
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <DollarSign size={18} className="text-slate-400" />
                  {job.salary}
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <Clock size={18} className="text-slate-400" />
                  Imediato
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {job.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-200/50 text-slate-600 text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <a 
                href="https://wa.me/258871080700?text=Olá,%20gostaria%20de%20me%20candidatar%20à%20vaga%20de%20..."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-white border border-slate-200 text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2 group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all duration-300"
              >
                Candidatar-se
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
