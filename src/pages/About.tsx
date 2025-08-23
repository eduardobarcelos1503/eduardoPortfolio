import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Code, Heart, Users } from 'lucide-react';
import { Card, CardContent } from '../components/ui/FCCard';
import photoprofileImage from '../assets/photoprofile.png';
import coffeeImage from '../assets/coffe.png';

const skills = [
  'JavaScript/TypeScript',
  'React/Next.js',
  'Node.js',
  'Java/Spring Boot',
  'Python',
  'PostgreSQL/MongoDB',
  'Docker/Kubernetes',
  'AWS/Azure',
  'Git/GitHub',
  'Figma/Design Systems',
];

const experiences = [
  {
    title: 'Desenvolvedora Full Stack',
    company: 'Tech Company',
    period: '2022 - Presente',
    description: 'Desenvolvimento de aplicações web escaláveis usando React, Node.js e cloud computing.',
  },
  {
    title: 'Desenvolvedora Backend',
    company: 'Startup IoT',
    period: '2020 - 2022',
    description: 'Criação de APIs e sistemas embarcados para soluções IoT industriais.',
  },
  {
    title: 'Estagiária de Desenvolvimento',
    company: 'Software House',
    period: '2019 - 2020',
    description: 'Primeiros passos no desenvolvimento web e mobile, aprendendo as bases da programação.',
  },
];

const values = [
  {
    icon: Code,
    title: 'Tecnologia',
    description: 'Paixão por criar soluções inovadoras que fazem a diferença na vida das pessoas.',
  },
  {
    icon: Users,
    title: 'Comunidade',
    description: 'Acredito no poder do compartilhamento de conhecimento e colaboração.',
  },
  {
    icon: Heart,
    title: 'Propósito',
    description: 'Busco sempre projetos que tenham impacto positivo na sociedade.',
  },
  {
    icon: Coffee,
    title: 'Equilíbrio',
    description: 'Valorizo momentos de pausa, reflexão e conexão com pessoas especiais.',
  },
];

export const About: React.FC = () => {
  return (
    <div className="min-h-screen py-20">
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <img
                  src={photoprofileImage}
                  alt="Foto de perfil"
                  className="rounded-2xl shadow-2xl max-w-md w-full"
                />
                <div className="absolute -bottom-4 -right-4 bg-secondary p-4 rounded-full">
                  <Coffee className="w-8 h-8 text-secondary-foreground" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <img 
                  src={coffeeImage} 
                  alt="Coffee" 
                  className="w-10 h-10"
                />
                <h1 className="text-4xl font-bold fc-gradient-text">Titulo </h1>
              </div>
              
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  Aqui você pode contar sobre sua trajetória, experiências e valores
                  pessoais. Fale sobre sua jornada na tecnologia, projetos relevantes e
                  participação em comunidades.
                </p>
              </div>

              <div className="pt-4">
                <p className="text-sm text-muted-foreground italic">
                  Coloque aqui uma frase ou citação que represente seus valores.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-4">Meus Valores</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Os princípios que guiam minha jornada profissional e pessoal
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center">
                    <CardContent className="p-6">
                      <div className="flex justify-center mb-4">
                        <div className="p-3 bg-primary/10 rounded-full">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-4">Experiência</h2>
            <p className="text-muted-foreground">
              Minha jornada profissional na tecnologia
            </p>
          </motion.div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.title}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0 self-start">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-4">Habilidades</h2>
            <p className="text-muted-foreground">
              Tecnologias e ferramentas que domino
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-card border border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors"
              >
                <span className="text-sm font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-4">Formação</h2>
            <p className="text-muted-foreground">
              Minha jornada acadêmica e aprendizado contínuo
            </p>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Pós-graduação em Arquitetura de Software</h3>
                      <p className="text-primary font-medium">Em andamento</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0 self-start">
                      2024 - 2025
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    Especialização em design de sistemas escaláveis, microserviços e arquiteturas modernas.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold">Engenharia de Computação</h3>
                      <p className="text-primary font-medium">UNIVESP</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0 self-start">
                      2018 - 2022
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    Formação sólida em fundamentos da computação, sistemas embarcados e desenvolvimento de software.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

