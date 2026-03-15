import { Link } from 'react-router-dom';
import { Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pegaso-dark border-t border-white/10 pt-16 pb-8" id="contato">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold tracking-tight text-white">
                PEGASO<span className="text-pegaso-yellow">RACING</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              Performance & Education. Onde a paixão pelas pistas encontra o conhecimento técnico de ponta.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-pegaso-yellow transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pegaso-yellow transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Home</Link></li>
              <li><Link to="/oficina" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Oficina de Preparação</Link></li>
              <li><Link to="/escola" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Escola de Mecânica</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Serviços</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Dinamômetro</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Remap de Injeção</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Motores Forjados</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pegaso-yellow text-sm transition-colors">Cursos Presenciais</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-pegaso-yellow shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Av. das Pistas, 1000 - Distrito Industrial, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-pegaso-yellow shrink-0" />
                <span className="text-gray-400 text-sm">(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-pegaso-yellow shrink-0" />
                <span className="text-gray-400 text-sm">contato@pegasoracing.com.br</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Pegaso Racing. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
