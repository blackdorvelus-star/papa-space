import { useTranslation } from 'react-i18next';
import { ArrowRight, Users, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6"
          >
            {t('hero.title')}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              {t('hero.cta')}
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-card border-2 border-border text-foreground rounded-lg font-semibold text-lg hover:bg-muted transition-colors">
              En savoir plus
            </button>
          </motion.div>
        </div>

        {/* Feature Highlights */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Communauté Solide</h3>
            <p className="text-muted-foreground">Échangez avec d'autres pères qui partagent vos défis et vos victoires au quotidien.</p>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Espace Bienveillant</h3>
            <p className="text-muted-foreground">Un lieu sûr, sans jugement, pour aborder toutes les facettes de la paternité.</p>
          </div>
          
          <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-secondary/20 text-primary rounded-xl flex items-center justify-center mb-4">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">Entraide et Soutien</h3>
            <p className="text-muted-foreground">Partagez vos conseils, ressources et bons plans avec le reste de la communauté.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
