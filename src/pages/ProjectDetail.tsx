import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Calendar, Code } from 'lucide-react';
import { Button } from '../components/ui/FCButton';
import { StatusBadge } from '../components/ui/FCBadge';
import { Card, CardContent } from '../components/ui/FCCard';
import { apiService, Project } from '../services/api';
import lightprojectImage from '../assets/lightproject.png';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProject = async () => {
      if (!slug) return;
      
      try {
        const projectData = await apiService.getProjectBySlug(slug);
        setProject(projectData);
      } catch (error) {
        console.error('Error loading project:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Projeto não encontrado</h1>
          <p className="text-muted-foreground mb-8">
            O projeto que você está procurando não existe ou foi removido.
          </p>
          <Link to="/projects">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar aos Projetos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-6xl mx-auto">
          <Link to="/projects">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar aos Projetos
            </Button>
          </Link>
        </div>
      </div>
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center" style={{ background: project.background }}>
                <img 
                  src={project.image || lightprojectImage} 
                  alt={project.title} 
                  className="w-32 h-32 opacity-60"
                        style={{ width: `${8 * (project.imageScale ?? 1)}rem`, height: `${8 * (project.imageScale ?? 1)}rem`, objectFit: 'contain' }}
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div>
                <StatusBadge status={project.status} className="mb-4" />
                <h1 className="text-4xl font-bold fc-gradient-text mb-4">
                  {project.title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                {project.demoUrl && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="lg" className="w-full sm:w-auto">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Demo
                    </Button>
                  </a>
                )}
                
                {project.repoUrl && (
                  <a 
                    href={project.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                      <Github className="w-4 h-4 mr-2" />
                      Ver Código
                    </Button>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-semibold mb-6">Sobre o Projeto</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Descrição</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-3">Objetivos</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Este projeto foi desenvolvido com foco em demonstrar habilidades técnicas 
                          e resolver problemas reais. Através de uma abordagem didática e prática, 
                          busca-se criar soluções eficientes e escaláveis.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-3">Funcionalidades</h3>
                        <ul className="text-muted-foreground space-y-2">
                          <li>• Interface intuitiva e responsiva</li>
                          <li>• Arquitetura escalável e bem estruturada</li>
                          <li>• Integração com APIs e serviços externos</li>
                          <li>• Testes automatizados e documentação completa</li>
                          <li>• Deploy automatizado e CI/CD</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <Code className="w-5 h-5 mr-2 text-primary" />
                      <h3 className="font-semibold">Tecnologias</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.techs.map((tech) => (
                        <span 
                          key={tech}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4">Informações do Projeto</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground">Status</label>
                        <div className="mt-1">
                          <StatusBadge status={project.status} />
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-sm text-muted-foreground">Tipo</label>
                        <p className="font-medium">
                          {project.techs.includes('React') ? 'Frontend' : 
                           project.techs.includes('Spring Boot') ? 'Backend' : 
                           'Full Stack'}
                        </p>
                      </div>

                      {project.repoUrl && (
                        <div>
                          <label className="text-sm text-muted-foreground">Repositório</label>
                          <a 
                            href={project.repoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block text-primary hover:underline"
                          >
                            Ver no GitHub
                          </a>
                        </div>
                      )}

                      {project.demoUrl && (
                        <div>
                          <label className="text-sm text-muted-foreground">Demo</label>
                          <a 
                            href={project.demoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block text-primary hover:underline"
                          >
                            Acessar aplicação
                          </a>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8 py-20 mt-20 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-4">
              Gostou do projeto?
            </h2>
            <p className="text-muted-foreground mb-8">
              Explore outros projetos ou entre em contato para discutir uma colaboração!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/projects">
                <Button variant="primary">
                  Ver outros projetos
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="ghost">
                  Entrar em contato
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;

