import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Maria Silva",
    role: "Empregadora",
    text: "Excelente serviço! Encontrei uma babá de confiança em menos de 2 dias. Recomendo vivamente a Agência Organizadora E.I.",
    rating: 5
  },
  {
    name: "João M.",
    role: "Candidato",
    text: "Graças à agência consegui um emprego como motorista. O processo foi rápido e muito profissional.",
    rating: 5
  },
  {
    name: "Ana P.",
    role: "Empregadora",
    text: "Profissionalismo e rapidez. A seleção dos candidatos foi muito assertiva para o que eu precisava.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          O Que Dizem Sobre Nós
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Quote className="text-brand-blue/20 w-12 h-12 mb-6" />
              <p className="text-slate-600 mb-6 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.name}`} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{testimonial.role}</p>
                </div>
              </div>

              <div className="absolute top-8 right-8 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
