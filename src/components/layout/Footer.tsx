import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Send,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Send, href: '#', label: 'Telegram' },
];

const quickLinks = [
  { key: 'news', path: '/news' },
  { key: 'documents', path: '/documents' },
  { key: 'leadership', path: '/leadership' },
  { key: 'contact', path: '/contact' },
];

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="space-y-4 mt-12">
  {/* Footer text */}
  <p className="text-background/70 text-sm leading-relaxed">
    {t('footer.aboutText')}
  </p>

  {/* Social links */}
  <div className="flex items-center gap-3">
    {socialLinks.map((social) => {
      const Icon = social.icon;
      return (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
          aria-label={social.label}
        >
          <Icon className="h-4 w-4" />
        </a>
      );
    })}
  </div>
</div>


          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">{t('footer.contactInfo')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{t('footer.address')}</span>
              </li>
              <li>
                <a 
                  href={`tel:${t('footer.phone').replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{t('footer.phone')}</span>
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${t('footer.email')}`}
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{t('footer.email')}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Map Preview */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">{t('nav.map')}</h4>
            <div className="aspect-video rounded-lg overflow-hidden bg-background/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191884.83987988!2d69.1156!3d41.3111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-background/60">
    
    {/* Logo va copyright */}
    <div className="flex items-center gap-2">
      {/* Agar PNG bo'lsa */}
      <img src="/logo-second.svg" alt="Logo of tashkent" className="h-16 w-auto" />
      <p>© {currentYear} Toshkent V. {t('footer.rights')}</p>
    </div>

    {/* Linklar */}
    <div className="flex items-center gap-6">
      <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
      <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
    </div>

  </div>
</div>

      </div>
    </footer>
  );
}
