import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2, Gauge, Wrench, Zap, Trophy } from 'lucide-react';

export default function Home() {
  const stats = [
    { label: 'Anos de Experiência', value: '12+', icon: Trophy },
    { label: 'Projetos', value: '850+', icon: Wrench },
    { label: 'Alunos', value: '2.4k', icon: CheckCircle2 },
    { label: 'Puxadas de Dyno', value: '15k', icon: Gauge },
  ];

  return (
    <div className="bg-pegaso-black min-h-screen text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?q=80&w=2025&auto=format&fit=crop"
            alt="Mecânico trabalhando em motor de alta performance"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-pegaso-black via-pegaso-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 uppercase">
              PEGASO<span className="text-pegaso-yellow">RACING</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-medium">
              Performance & Education: Onde a paixão pelas pistas encontra o conhecimento técnico de ponta.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Link
              to="/oficina"
              className="w-full sm:w-auto bg-pegaso-yellow text-pegaso-black hover:bg-pegaso-yellow-hover px-8 py-4 rounded-md text-lg font-bold transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(255,204,0,0.3)]"
            >
              Preparação de Alta Performance
            </Link>
            <Link
              to="/escola"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-pegaso-black px-8 py-4 rounded-md text-lg font-bold transition-all hover:-translate-y-1"
            >
              Cursos de Mecânica
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-pegaso-black"
                  src={`https://i.pravatar.cc/100?img=${i + 10}`}
                  alt="Aluno"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <span className="text-sm font-semibold ml-2">+800 Alunos Formados</span>
          </motion.div>
        </div>
      </section>

      {/* Dinamômetro & Remap */}
      <section className="py-24 bg-pegaso-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-pegaso-yellow/20 blur-2xl rounded-full z-0" />
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop"
                alt="Carro no dinamômetro"
                className="relative z-10 rounded-xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-pegaso-yellow text-pegaso-black p-6 rounded-xl font-bold shadow-xl z-20">
                <div className="text-4xl font-bold mb-1">1000+</div>
                <div className="text-sm uppercase tracking-wider">WHP Medidos</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase">
                Dinamômetro <span className="text-pegaso-yellow">& Remap</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Extraia o máximo de potência com segurança. Nosso dinamômetro de última geração permite um acerto fino e preciso para qualquer projeto, seja rua ou pista.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  'Aferição de HP e Torque com precisão',
                  'Diagnóstico avançado em tempo real',
                  'Acerto de injeção programável (FuelTech, Motec, etc)',
                  'Simulação de carga e condições de pista'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-pegaso-yellow shrink-0" />
                    <span className="text-gray-200 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className="inline-flex items-center gap-2 bg-white text-pegaso-black hover:bg-gray-200 px-8 py-4 rounded-md text-lg font-bold transition-all hover:scale-105"
              >
                Agendar Teste
                <ChevronRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Frentes de Negócio */}
      <section className="py-24 bg-pegaso-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Nossas Frentes</h2>
            <div className="w-24 h-1 bg-pegaso-yellow mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card Oficina */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-pegaso-dark"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1486262715619-670810a044e1?q=80&w=2072&auto=format&fit=crop"
                  alt="Oficina"
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pegaso-black via-pegaso-black/60 to-transparent" />
              </div>
              
              <div className="relative z-10 p-10 h-full flex flex-col justify-end min-h-[400px]">
                <div className="mb-auto">
                  <div className="w-14 h-14 bg-pegaso-yellow rounded-xl flex items-center justify-center mb-6">
                    <Wrench className="w-7 h-7 text-pegaso-black" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4 uppercase">Oficina de Preparação</h3>
                <p className="text-gray-300 mb-6">
                  Projetos Turbo, Aspirado, Motores Forjados, Upgrades de Freios e Suspensão.
                </p>
                <Link
                  to="/oficina"
                  className="inline-flex items-center gap-2 text-pegaso-yellow font-bold group-hover:text-white transition-colors"
                >
                  Ver Projetos
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-pegaso-yellow rounded-2xl transition-colors duration-300 pointer-events-none" />
            </motion.div>

            {/* Card Escola */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-pegaso-dark"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=2000&auto=format&fit=crop"
                  alt="Escola"
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pegaso-black via-pegaso-black/60 to-transparent" />
              </div>
              
              <div className="relative z-10 p-10 h-full flex flex-col justify-end min-h-[400px]">
                <div className="mb-auto">
                  <div className="w-14 h-14 bg-pegaso-yellow rounded-xl flex items-center justify-center mb-6">
                    <Zap className="w-7 h-7 text-pegaso-black" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-4 uppercase">Escola de Mecânica</h3>
                <p className="text-gray-300 mb-6">
                  Cursos práticos de Montagem de Motores, Elétrica Automotiva e Injeção Programável.
                </p>
                <Link
                  to="/escola"
                  className="inline-flex items-center gap-2 text-pegaso-yellow font-bold group-hover:text-white transition-colors"
                >
                  Ver Cursos
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-pegaso-yellow rounded-2xl transition-colors duration-300 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Barra de Estatísticas */}
      <section className="bg-pegaso-yellow py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-pegaso-black/20">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center px-4"
                >
                  <div className="flex justify-center mb-4">
                    <Icon className="w-8 h-8 text-pegaso-black" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-pegaso-black mb-2">
                    {stat.value}
                  </div>
                  <div className="text-pegaso-black/80 font-bold uppercase tracking-wider text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
