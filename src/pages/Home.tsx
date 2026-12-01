import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Coffee } from 'lucide-react';
import { Card, CardContent } from '../components/ui/FCCard';
import { Button } from '../components/ui/FCButton';
import { apiService, Post, Project } from '../services/api';
import logoImage from '../assets/logo.png';
import logoImageEB from '../assets/logoE_B.png';
import photoprofileImage from '../assets/logo_eduardo_barcelos/screen.png';
import coffeeImage from '../assets/coffe.png';
import bookblogImage from '../assets/bookblog.png';
import lightprojectImage from '../assets/lightproject.png';

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
 
  useEffect(() => {
    const loadData = async () => {
      const [postsData, projectsData] = await Promise.all([
        apiService.listPosts(),
        apiService.listProjects(),
      ]);
      
      setPosts(postsData.slice(0, 3)); // Show only first 3
      setProjects(projectsData.slice(0, 3)); // Show only first 3
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img 
              src={logoImageEB} 
              alt="FC Creative Space" 
              className="h-32 w-auto md:h-40 fc-glow"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold">
              Aqui você descreve um título
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Subtítulo para descrever sobre seu perfil ou trabalho
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Contate-me
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <img
                  src={photoprofileImage}
                  alt="Foto de perfil"
                  className="rounded-2xl shadow-2xl max-w-sm w-full"
                />
                <div className="absolute -bottom-4 -right-4 bg-secondary p-3 rounded-full">
                  <Coffee className="w-6 h-6 text-secondary-foreground" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <img 
                  src={coffeeImage} 
                  alt="Coffee" 
                  className="w-8 h-8"
                />
                <h2 className="text-3xl font-bold fc-gradient-text">Titulo </h2>
              </div>
              
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Aqui você descreve o seu perfil profissional ou pessoal,
                  podendo incluir formação, habilidades, certificações e
                  serviços oferecidos.
                </p>
              </div>

              <Link to="/about">
                <Button variant="primary" className="mt-6">
                  Saiba mais
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img 
                src={bookblogImage} 
                alt="Blog" 
                className="w-8 h-8"
              />
              <h2 className="text-3xl font-bold fc-gradient-text">Blog</h2>
            </div>
            <p className="text-muted-foreground">
              Artigos sobre design, tecnologia e a era da inteligência artificial
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Link to={`/blog/${post.slug}`}>
                  <Card variant="blog" className="h-full">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <img 
                        src={bookblogImage} 
                        alt={post.title} 
                        className="w-16 h-16 opacity-60"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <Button variant="ghost" size="sm">
                        Ver mais
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/blog">
              <Button variant="primary">
                Acesse a página do Blog
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img 
                src={lightprojectImage} 
                alt="Projetos" 
                className="w-8 h-8"
              />
              <h2 className="text-3xl font-bold fc-gradient-text">Projetos</h2>
            </div>
            <p className="text-muted-foreground">
              Exemplos de projetos de desenvolvimento, IoT e controle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Link to={`/projects/${project.slug}`}>
                  <Card variant="project" className="h-full">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <img 
                        src={lightprojectImage} 
                        alt={project.title} 
                        className="w-16 h-16 opacity-60"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {project.description}
                      </p>
                      <Button variant="ghost" size="sm">
                        Ver detalhes
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/projects">
              <Button variant="primary">
                Acesso a página de projetos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold fc-gradient-text mb-8">Vamos conversar?</h2>
            <p className="text-muted-foreground mb-8">
              Envie uma mensagem ou conecte-se nas redes sociais
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Entre em contato para parcerias
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

