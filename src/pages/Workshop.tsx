import { motion } from 'motion/react';
import { Settings, Zap, Wrench, ShieldCheck, ArrowRight, MessageCircle } from 'lucide-react';

export default function Workshop() {
  const services = [
    {
      title: 'Instalação de Kit Padaria',
      description: 'O primeiro passo para a performance. Kits turbo básicos com acerto fino para o dia a dia, garantindo confiabilidade e diversão.',
      icon: Settings
    },
    {
      title: 'Upgrades de Turbina',
      description: 'Dimensionamento e instalação de turbinas maiores, intercoolers, pressurização e válvulas de alívio de alta vazão.',
      icon: Zap
    },
    {
      title: 'Swap de Motores',
      description: 'Troca completa de powertrain. Especialistas em swaps complexos com integração eletrônica perfeita e suportes customizados.',
      icon: Wrench
    },
    {
      title: 'Acerto de Injeção',
      description: 'Mapeamento completo em dinamômetro. Correções por sonda wideband, acerto de ponto, combustível e funções avançadas (Launch Control, Flat Shift).',
      icon: ShieldCheck
    }
  ];

  const projects = [
    {
      name: 'BMW 540i',
      power: '500 WHP',
      specs: 'Motor N62 V8, Supercharger Vortech V-3, Injeção FuelTech FT600, Escape Full Inox.',
      image: 'https://images.unsplash.com/photo-1555353540-64fd8b373c64?q=80&w=2070&auto=format&fit=crop'
    },
    {
      name: 'Porsche 911 Carrera S',
      power: '650 WHP',
      specs: 'Remap Stage 3, Turbos Híbridos, Downpipes Catless, Intercooler de Alta Vazão.',
      image: 'https://images.unsplash.com/photo-1503376713356-20f6266b41ce?q=80&w=1974&auto=format&fit=crop'
    },
    {
      name: 'VW Gol GTI (Track Day)',
      power: '420 WHP',
      specs: 'Motor AP 2.0 Forjado, Turbina HX40, Cabeçote Fluxo Cruzado, Câmbio Forjado Sapinho.',
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop'
    },
    {
      name: 'Audi RS3',
      power: '700 WHP',
      specs: 'Motor 2.5 TFSI, Kit Turbo TTE777, Bomba de Alta Autotech, Injeção Água/Metanol.',
      image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?q=80&w=2074&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-pegaso-black min-h-screen text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486262715619-670810a044e1?q=80&w=2072&auto=format&fit=crop"
            alt="Oficina de alta performance"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pegaso-black via-pegaso-black/80 to-pegaso-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-pegaso-yellow/10 text-pegaso-yellow px-4 py-2 rounded-full font-bold text-sm mb-6 border border-pegaso-yellow/20">
              <Zap className="w-5 h-5" />
              PERFORMANCE ABSOLUTA
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 uppercase">
              Engenharia de <br />
              <span className="text-pegaso-yellow">Alta Performance</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 font-medium">
              Projetos customizados, peças forjadas e acerto fino para extrair o máximo do seu projeto. Da rua para as pistas.
            </p>
            <div className="flex justify-center">
              <a
                href="#orcamento"
                className="bg-pegaso-yellow text-pegaso-black hover:bg-pegaso-yellow-hover px-8 py-4 rounded-md text-lg font-bold transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(255,204,0,0.3)] inline-flex items-center gap-2"
              >
                Fazer Orçamento
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-24 bg-pegaso-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Nossos Serviços</h2>
            <div className="w-24 h-1 bg-pegaso-yellow mx-auto mb-6" />
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Soluções completas em mecânica, eletrônica e preparação para o seu projeto.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-pegaso-black p-8 rounded-2xl border border-white/10 hover:border-pegaso-yellow transition-colors duration-300 group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-pegaso-yellow transition-colors duration-300">
                    <Icon className="w-7 h-7 text-pegaso-yellow group-hover:text-pegaso-black transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 uppercase">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galeria de Projetos */}
      <section className="py-24 bg-pegaso-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Projetos de Destaque</h2>
            <div className="w-24 h-1 bg-pegaso-yellow mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 aspect-[4/3]"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pegaso-black via-pegaso-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="inline-flex items-center gap-2 bg-pegaso-yellow text-pegaso-black px-3 py-1 rounded-md font-bold text-sm mb-3">
                      <Zap className="w-4 h-4" />
                      {project.power}
                    </div>
                    <h3 className="text-3xl font-bold uppercase mb-2">{project.name}</h3>
                    <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {project.specs}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section id="orcamento" className="py-24 bg-pegaso-yellow relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-pegaso-black mb-6 uppercase tracking-tight">
              Pronto para acelerar?
            </h2>
            <p className="text-xl text-pegaso-black/80 font-medium mb-10 max-w-2xl mx-auto">
              Traga seu projeto para a Pegaso Racing. Nossa equipe de especialistas está pronta para transformar seu sonho em realidade e extrair cada cavalo de potência disponível.
            </p>
            
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-pegaso-black text-white hover:bg-gray-900 px-10 py-5 rounded-xl text-xl font-bold transition-all hover:scale-105 shadow-2xl"
            >
              <MessageCircle className="w-6 h-6 text-pegaso-yellow" />
              Falar no WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
