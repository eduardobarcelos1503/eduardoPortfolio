import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/FCButton';
import rioluImage from '../assets/pokemons/riolu.png';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md text-center space-y-6"
      >
        <img src={rioluImage} alt="Riolu" className="w-24 h-24 mx-auto" />
        <h1 className="text-6xl font-bold fc-gradient-text">404</h1>
        <h2 className="text-2xl font-semibold">Página não encontrada</h2>
        <p className="text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi removido.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar para o início
            </Button>
          </Link>
          <Link to="/projects">
            <Button variant="ghost">Ver projetos</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
