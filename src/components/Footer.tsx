import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-6 md:px-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="text-2xl font-bold font-display text-white tracking-tight mb-6 block">
            Organizadora <span className="text-brand-orange">E.I</span>
          </a>
          <p className="max-w-sm mb-6">
            Conectando talentos a oportunidades em Moçambique com segurança, rapidez e confiança.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all duration-300">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all duration-300">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-brand-blue hover:text-white transition-all duration-300">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
          <ul className="space-y-4">
            <li><a href="#sobre" className="hover:text-brand-orange transition-colors">Sobre Nós</a></li>
            <li><a href="#servicos" className="hover:text-brand-orange transition-colors">Serviços</a></li>
            <li><a href="#processo" className="hover:text-brand-orange transition-colors">Processo</a></li>
            <li><a href="#vagas" className="hover:text-brand-orange transition-colors">Vagas</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Legal</h4>
          <ul className="space-y-4">
            <li><a href="#" className="hover:text-brand-orange transition-colors">Privacidade</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Termos de Uso</a></li>
            <li><a href="#" className="hover:text-brand-orange transition-colors">Cookies</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <p>© 2025 Agência de Emprego Organizadora E.I. Todos os direitos reservados.</p>
        <p>Feito com ❤️ em Matola</p>
      </div>
    </footer>
  );
}
