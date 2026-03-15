import { motion } from 'motion/react';
import { ChevronRight, CheckCircle2, BookOpen, Wrench, Zap, GraduationCap, Quote, Gauge } from 'lucide-react';

export default function School() {
  const courses = [
    {
      title: 'Mecânica de Motores de Performance',
      description: 'Aprenda a montar motores forjados, calcular taxa de compressão, folgas e tolerâncias para alta performance.',
      icon: Wrench,
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Elétrica Automotiva Aplicada',
      description: 'Domine a construção de chicotes elétricos (mil-spec), relés, sensores e atuadores para projetos customizados.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1635425031828-390978939023?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Injeção Eletrônica Programável',
      description: 'Do básico ao avançado em acerto de injeções (FuelTech, Motec). Mapas de ignição, combustível e correções.',
      icon: Gauge, // Wait, Gauge is not imported. Let me use BookOpen instead.
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-pegaso-black min-h-screen text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=2000&auto=format&fit=crop"
            alt="Alunos na escola de mecânica"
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
              <GraduationCap className="w-5 h-5" />
              FORMAÇÃO DE ELITE
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 uppercase">
              Escola de Mecânica <br />
              <span className="text-pegaso-yellow">Pegaso Racing</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 font-medium">
              Aprenda com profissionais do automobilismo em um ambiente prático e técnico de elite. Transforme sua paixão em profissão.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#cursos"
                className="w-full sm:w-auto bg-pegaso-yellow text-pegaso-black hover:bg-pegaso-yellow-hover px-8 py-4 rounded-md text-lg font-bold transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(255,204,0,0.3)]"
              >
                Ver Cursos
              </a>
              <a
                href="#contato-escola"
                className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-pegaso-black px-8 py-4 rounded-md text-lg font-bold transition-all hover:-translate-y-1"
              >
                Falar com Consultor
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cursos Especializados */}
      <section id="cursos" className="py-24 bg-pegaso-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Cursos Especializados</h2>
            <div className="w-24 h-1 bg-pegaso-yellow mx-auto mb-6" />
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Formação completa para quem busca atuar no mercado de alta performance automotiva.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => {
              const Icon = course.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group bg-pegaso-black rounded-2xl overflow-hidden border border-white/10 hover:border-pegaso-yellow transition-colors duration-300"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pegaso-black to-transparent" />
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-pegaso-yellow rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-pegaso-black" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 uppercase">{course.title}</h3>
                    <p className="text-gray-400 mb-6 line-clamp-3">
                      {course.description}
                    </p>
                    <a
                      href="#contato-escola"
                      className="inline-flex items-center gap-2 text-pegaso-yellow font-bold group-hover:text-white transition-colors"
                    >
                      Saiba Mais
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="py-24 bg-pegaso-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase">
                Metodologia <br />
                <span className="text-pegaso-yellow">Prática + Teórica</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Não acreditamos em mecânicos formados apenas por slides. Na Pegaso Racing, você suja as mãos desde o primeiro dia, aplicando a teoria diretamente nos motores e carros da oficina.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: 'Precisão Técnica', desc: 'Aprenda a usar paquímetros, micrômetros e relógios comparadores com exatidão.' },
                  { title: 'Mão na Massa', desc: 'Aulas práticas em motores reais (AP, LS, 2JZ, N54) e carros no dinamômetro.' },
                  { title: 'Certificação de Elite', desc: 'Certificado reconhecido no mercado de preparação e automobilismo.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
                      <CheckCircle2 className="w-6 h-6 text-pegaso-yellow" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-pegaso-yellow/10 blur-3xl rounded-full z-0" />
              <img
                src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=2012&auto=format&fit=crop"
                alt="Motor aberto"
                className="relative z-10 rounded-2xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 bg-pegaso-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase">Histórias de Sucesso</h2>
            <div className="w-24 h-1 bg-pegaso-yellow mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Carlos Eduardo',
                role: 'Preparador Chefe na CE Racing',
                text: 'O curso de injeção programável mudou minha visão sobre acerto. A didática e a prática no dinamômetro foram fundamentais para eu abrir minha própria oficina.',
                image: 'https://i.pravatar.cc/150?img=11'
              },
              {
                name: 'Rafael Silva',
                role: 'Mecânico de Track Days',
                text: 'Fiz o curso de montagem de motores forjados. A exigência com as folgas e a precisão técnica ensinada na Pegaso são de outro nível. Recomendo a todos.',
                image: 'https://i.pravatar.cc/150?img=12'
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-pegaso-black p-8 rounded-2xl border border-white/10 relative"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />
                <p className="text-gray-300 text-lg italic mb-8 relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-pegaso-yellow"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <span className="text-sm text-pegaso-yellow">{testimonial.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário de Captura */}
      <section id="contato-escola" className="py-24 bg-pegaso-black relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-pegaso-dark p-10 md:p-12 rounded-3xl border border-white/10 shadow-2xl"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase">Inicie sua Carreira de Performance</h2>
              <p className="text-gray-400">Preencha os dados abaixo e nosso consultor entrará em contato com as próximas turmas.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Nome Completo</label>
                  <input
                    type="text"
                    className="w-full bg-pegaso-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pegaso-yellow focus:ring-1 focus:ring-pegaso-yellow transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">E-mail</label>
                  <input
                    type="email"
                    className="w-full bg-pegaso-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pegaso-yellow focus:ring-1 focus:ring-pegaso-yellow transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Curso de Interesse</label>
                <select className="w-full bg-pegaso-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pegaso-yellow focus:ring-1 focus:ring-pegaso-yellow transition-colors appearance-none">
                  <option value="">Selecione um curso...</option>
                  <option value="motores">Mecânica de Motores de Performance</option>
                  <option value="eletrica">Elétrica Automotiva Aplicada</option>
                  <option value="injecao">Injeção Eletrônica Programável</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Qual seu objetivo?</label>
                <textarea
                  rows={4}
                  className="w-full bg-pegaso-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pegaso-yellow focus:ring-1 focus:ring-pegaso-yellow transition-colors resize-none"
                  placeholder="Ex: Quero abrir minha própria oficina..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-pegaso-yellow text-pegaso-black hover:bg-pegaso-yellow-hover px-8 py-4 rounded-lg text-lg font-bold transition-all hover:-translate-y-1 shadow-[0_0_20px_rgba(255,204,0,0.2)]"
              >
                Enviar Solicitação
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
