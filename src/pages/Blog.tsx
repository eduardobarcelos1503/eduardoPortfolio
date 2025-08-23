import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/FCCard';
import { Button } from '../components/ui/FCButton';
import { Badge } from '../components/ui/FCBadge';
import { apiService, Post } from '../services/api';
import bookblogImage from '../assets/bookblog.png';

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const postsData = await apiService.listPosts();
        setPosts(postsData);
      } catch (error) {
        console.error('Error loading posts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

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
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-3 mb-6">
              <img 
                src={bookblogImage} 
                alt="Blog" 
                className="w-12 h-12"
              />
              <h1 className="text-4xl font-bold fc-gradient-text">Blog</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Reflexões, dicas e experiências sobre tecnologia, carreira e vida
            </p>
          </motion.div>
        </div>
      </section>
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {posts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <img 
                src={bookblogImage} 
                alt="Sem posts" 
                className="w-24 h-24 mx-auto mb-6 opacity-50"
              />
              <h2 className="text-2xl font-semibold mb-4">Nenhum post encontrado</h2>
              <p className="text-muted-foreground">
                Os posts estão sendo preparados. Volte em breve!
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    <Card variant="blog" className="h-full group">
                      <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                        <img 
                          src={bookblogImage} 
                          alt={post.title} 
                          className="w-20 h-20 opacity-60 group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      
                      <CardContent className="p-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {post.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <h2 className="text-xl font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center text-sm text-muted-foreground mb-4">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(post.createdAt)}
                        </div>
                        <Button variant="ghost" size="sm" className="p-0 h-auto">
                          Ler artigo completo
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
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
              Não perca nenhum post
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Receba notificações sobre novos artigos, dicas exclusivas e conteúdos 
              especiais diretamente no seu e-mail.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Entrar em contato
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

