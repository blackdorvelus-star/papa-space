import { useTranslation } from 'react-i18next';
import { Globe, Shield, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Papa Space</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {t('nav.home')}
            </a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {t('nav.community')}
            </a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {t('nav.resources')}
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
            >
              <Globe className="h-4 w-4" />
              {i18n.language.toUpperCase()}
            </button>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
              {t('nav.login')}
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="space-y-1 px-4 pb-3 pt-2">
            <a href="#" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md">
              {t('nav.home')}
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md">
              {t('nav.community')}
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md">
              {t('nav.resources')}
            </a>
            <button 
              onClick={toggleLanguage}
              className="flex w-full items-center gap-2 px-3 py-2 text-base font-medium text-foreground hover:bg-muted rounded-md"
            >
              <Globe className="h-4 w-4" />
              {i18n.language === 'fr' ? 'English' : 'Français'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
