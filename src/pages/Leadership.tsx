import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import leader1 from '@/assets/leader-1.jpg';
import leader2 from '@/assets/leader-2.jpg';
import leader3 from '@/assets/leader-3.jpg';

const leaders = [
  {
    id: 1,
    name: 'Aziz Karimov',
    position: 'Director General',
    department: 'Executive Office',
    bio: 'Leading the organization with over 20 years of experience in public administration and strategic planning.',
    address: 'Tashkent, Uzbekistan',
    email: 'a.karimov@gov.example.com',
    phone: '+998 71 123 45 01',
    image: leader1,
  },
  {
    id: 2,
    name: 'Dilnoza Rashidova',
    position: 'Deputy Director',
    department: 'Operations',
    bio: 'Overseeing daily operations and implementing efficiency improvements across all departments.',
    address: 'Tashkent, Uzbekistan',
    email: 'd.rashidova@gov.example.com',
    phone: '+998 71 123 45 02',
    image: leader2,
  },
  {
    id: 3,
    name: 'Rustam Aliyev',
    position: 'Chief of Operations',
    department: 'Regional Affairs',
    bio: 'Coordinating regional development initiatives and ensuring consistent service delivery nationwide.',
    address: 'Samarkand, Uzbekistan',
    email: 'r.aliyev@gov.example.com',
    phone: '+998 71 123 45 03',
    image: leader3,
  },
  {
    id: 4,
    name: 'Nodira Umarova',
    position: 'Chief Financial Officer',
    department: 'Finance',
    bio: 'Managing financial planning, budgeting, and ensuring fiscal responsibility in all operations.',
    address: 'Tashkent, Uzbekistan',
    email: 'n.umarova@gov.example.com',
    phone: '+998 71 123 45 04',
    image: leader2,
  },
  {
    id: 5,
    name: 'Bekzod Toshev',
    position: 'Chief Technology Officer',
    department: 'Information Technology',
    bio: 'Leading digital transformation initiatives and modernizing government IT infrastructure.',
    address: 'Tashkent, Uzbekistan',
    email: 'b.toshev@gov.example.com',
    phone: '+998 71 123 45 05',
    image: leader1,
  },
  {
    id: 6,
    name: 'Malika Saidova',
    position: 'Director of Communications',
    department: 'Public Relations',
    bio: 'Managing public communications and ensuring transparent information sharing with citizens.',
    address: 'Tashkent, Uzbekistan',
    email: 'm.saidova@gov.example.com',
    phone: '+998 71 123 45 06',
    image: leader2,
  },
];

const Leadership = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <div className="bg-hero-gradient py-16 lg:py-24">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              {t('leadership.title')}
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              {t('leadership.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders.map((leader, idx) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-card rounded-xl border border-border overflow-hidden group card-interactive"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  {leader.department}
                </span>
                <h3 className="font-display text-xl font-semibold text-heading mt-3 mb-1">
                  {leader.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-3">{leader.position}</p>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{leader.bio}</p>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {leader.address}
                  </p>
                  <a 
                    href={`mailto:${leader.email}`}
                    className="flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    {leader.email}
                  </a>
                  <a 
                    href={`tel:${leader.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 hover:text-primary transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    {leader.phone}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-surface-subtle py-12 lg:py-16">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="font-display text-2xl lg:text-3xl font-semibold text-heading mb-4">
              {t('map.title')}
            </h2>
            <p className="text-muted-foreground">{t('map.subtitle')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-border shadow-lg h-[400px] lg:h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191884.83987988!2d69.1156!3d41.3111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Locations"
            />
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/map">
              <Button variant="outline" className="gap-2">
                {t('map.title')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Leadership;
