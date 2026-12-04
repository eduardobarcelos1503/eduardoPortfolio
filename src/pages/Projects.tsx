import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { Card, CardContent } from '../components/ui/FCCard';
import { Button } from '../components/ui/FCButton';
import { StatusBadge } from '../components/ui/FCBadge';
import { apiService, Project } from '../services/api';
import lightprojectImage from '../assets/lightproject.png';

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const projectsData = await apiService.listProjects();
        setProjects(projectsData);
      } catch (error) {
        console.error('Error loading projects:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <img 
                src={lightprojectImage} 
                alt="Projetos" 
                className="w-12 h-12"
              />
              <h1 className="text-4xl font-bold fc-gradient-text">Projetos</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Soluções em código, design e gestão
            </p>
          </motion.div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {projects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <img 
                src={lightprojectImage} 
                alt="Sem projetos" 
                className="w-24 h-24 mx-auto mb-6 opacity-50"
              />
              <h2 className="text-2xl font-semibold mb-4">Nenhum projeto encontrado</h2>
              <p className="text-muted-foreground">
                Os projetos estão sendo organizados. Volte em breve!
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card variant="project" className="h-full group">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden" style={{ background: project.background }}>
                      <img 
                        src={project.image || lightprojectImage} 
                        alt={project.title} 
                        className="w-20 h-20 opacity-60 group-hover:scale-110 transition-transform duration-300"
                        style={{ width: `${5 * (project.imageScale ?? 1)}rem`, height: `${5 * (project.imageScale ?? 1)}rem`, objectFit: 'contain' }}
                      />
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <StatusBadge status={project.status} />
                      </div>
                      <h2 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h2>

                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.techs.slice(0, 3).map((tech) => (
                          <span 
                            key={tech}
                            className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techs.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{project.techs.length - 3} mais
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col space-y-3">
                        <Link to={`/projects/${project.slug}`}>
                          <Button variant="primary" size="sm" className="w-full">
                            Ver detalhes
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                        
                        <div className="flex space-x-2">
                          {project.repoUrl && (
                            <a 
                              href={project.repoUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex-1"
                            >
                              <Button variant="ghost" size="sm" className="w-full">
                                <Github className="w-4 h-4 mr-2" />
                                Código
                              </Button>
                            </a>
                          )}
                          
                          {project.demoUrl && (
                            <a 
                              href={project.demoUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex-1"
                            >
                              <Button variant="ghost" size="sm" className="w-full">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                Demo
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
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
              Tem uma ideia de projeto?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Vamos conversar sobre como posso ajudar a transformar sua ideia em realidade. 
              Estou sempre aberta a novos desafios e colaborações.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Vamos conversar
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Projects;

