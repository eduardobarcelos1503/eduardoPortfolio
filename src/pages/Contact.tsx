import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageCircle, Linkedin, Github, Youtube, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/FCCard';
import { Button } from '../components/ui/FCButton';
import { useAnalytics } from '../services/analytics';
import profileImage from '../assets/logoE_B.png';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/eduardo-viana1503',
    icon: Linkedin,
    color: 'hover:text-blue-500',
    description: 'Conecte-se profissionalmente',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/41987988646',
    icon: MessageCircle,
    color: 'hover:text-green-500',
    description: 'Conversa rápida e direta',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/eduardobarcelos1503',
    icon: Github,
    color: 'hover:text-gray-400',
    description: 'Veja projetos e código',
  },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { trackEvent } = useAnalytics();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Mensagem deve ter pelo menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Nova mensagem do portfólio - ${formData.name}`,
          from_name: 'Portfólio Eduardo Barcelos',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Falha ao enviar');
      }
      
      trackEvent('contact_form_submit', {
        name: formData.name,
        email: formData.email,
        messageLength: formData.message.length,
      });

      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Não foi possível enviar sua mensagem. Tente novamente ou use as outras formas de contato.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Mensagem enviada!</h1>
            <p className="text-muted-foreground mb-8">
              Obrigado pelo contato! Retornarei em breve.
              Enquanto isso, que tal conhecer alguns projetos?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="primary" 
                onClick={() => setIsSubmitted(false)}
              >
                Enviar outra mensagem
              </Button>
              <Button variant="ghost" onClick={() => window.location.href = '/projects'}>
                Ver projetos
              </Button>
            </div>
          </motion.div>
        </div>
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
            <div className="flex items-center justify-center mb-6">
              <img
                src={profileImage}
                alt="Foto de perfil"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <h1 className="text-4xl font-bold fc-gradient-text mb-4">Vamos conversar?</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Envie uma mensagem ou conecte-se nas redes sociais
            </p>
          </motion.div>
        </div>
      </section>

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Mail className="w-6 h-6 text-primary mr-3" />
                    <h2 className="text-2xl font-semibold">Envie uma mensagem</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Nome *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                          errors.name ? 'border-red-500' : 'border-border'
                        }`}
                        placeholder="Seu nome completo"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${
                          errors.email ? 'border-red-500' : 'border-border'
                        }`}
                        placeholder="seu@email.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Mensagem *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        className={`w-full px-4 py-3 bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none ${
                          errors.message ? 'border-red-500' : 'border-border'
                        }`}
                        placeholder="Conte-me sobre seu projeto, ideia ou apenas diga olá..."
                      />
                      {errors.message && (
                        <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                      )}
                    </div>

                    {submitError && (
                      <p className="text-red-500 text-sm">{submitError}</p>
                    )}

                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Entre em contato para parcerias
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-semibold mb-6">Outras formas de contato</h2>
                <p className="text-muted-foreground mb-8">
                  Prefere uma conversa mais rápida? Escolha a plataforma que mais te agrada!
                </p>
              </div>

              <div className="space-y-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.div
                      key={social.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1 * index }}
                    >
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                        onClick={() => trackEvent('social_link_click', { platform: social.name })}
                      >
                        <Card className="group hover:border-primary/50 transition-colors">
                          <CardContent className="p-6">
                            <div className="flex items-center space-x-4">
                              <div className={`w-12 h-12 rounded-full bg-card border flex items-center justify-center group-hover:border-primary/50 transition-colors ${social.color}`}>
                                <Icon className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="font-semibold group-hover:text-primary transition-colors">
                                  {social.name}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                  {social.description}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </a>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3">Tempo de resposta</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      📧 E-mail: Até 24 horas
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      💬 WhatsApp: Algumas horas
                    </p>
                    <p className="text-sm text-muted-foreground">
                      💼 LinkedIn: 1-2 dias úteis
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

