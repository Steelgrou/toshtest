import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

import leader1 from '@/assets/leader-1.jpg';
import leader2 from '@/assets/leader-2.jpg';
import leader3 from '@/assets/leader-3.jpg';

const leaders = [
  {
    id: 1,
    name: 'Aziz Karimov',
    position: 'Director General',
    address: 'Tashkent, Uzbekistan',
    image: leader1,
    coordinates: { lat: 41.3111, lng: 69.2797 },
  },
  {
    id: 2,
    name: 'Dilnoza Rashidova',
    position: 'Deputy Director',
    address: 'Tashkent, Uzbekistan',
    image: leader2,
    coordinates: { lat: 41.3089, lng: 69.2822 },
  },
  {
    id: 3,
    name: 'Rustam Aliyev',
    position: 'Chief of Operations',
    address: 'Samarkand, Uzbekistan',
    image: leader3,
    coordinates: { lat: 39.6542, lng: 66.9597 },
  },
];

export function LeadershipSection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl lg:text-4xl font-semibold text-heading mb-4">
            {t('leadership.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('leadership.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Leaders Cards */}
          <div className="space-y-4">
            {leaders.map((leader, idx) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link
                  to={`/leadership/${leader.id}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group card-interactive"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg font-semibold text-heading group-hover:text-primary transition-colors">
                      {leader.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">
                      {leader.position}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {leader.address}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="pt-4"
            >
              <Link to="/leadership">
                <Button variant="outline" className="w-full gap-2">
                  {t('leadership.viewAll')}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Interactive Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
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
              title="Leadership Map"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
