import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Linkedin, MessageCircle, Github } from 'lucide-react';
import logoImage from '../assets/logoE_B.png';

const socialLinks = [
  {
    name: 'YouTube',
    href: 'https://youtube.com/seu-canal',
    icon: Youtube,
    color: 'hover:text-red-500',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/seu-perfil',
    icon: Linkedin,
    color: 'hover:text-blue-500',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/seu-numero',
    icon: MessageCircle,
    color: 'hover:text-green-500',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/seuusuario',
    icon: Github,
    color: 'hover:text-gray-400',
  },
];

const footerLinks = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: '/blog' },
  { name: 'Projetos', href: '/projects' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <img 
                src={logoImage} 
                alt="FC Creative Space" 
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              Espaço criativo para apresentar seus projetos e ideias.
              Personalize esta descrição com as informações que desejar.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Navegação</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Conecte-se</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-muted-foreground transition-colors ${social.color}`}
                    aria-label={`Seguir no ${social.name}`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-muted-foreground text-sm">
            © 2026 Eduardo Barcelos Viana. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

