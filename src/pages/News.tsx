import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Calendar, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

import heroImage1 from '@/assets/hero-1.jpg';
import heroImage2 from '@/assets/hero-2.jpg';
import heroImage3 from '@/assets/hero-3.jpg';

const allNews = [
  {
    id: 1,
    title: 'New Government Portal Launches with Enhanced Features',
    excerpt: 'The official government portal has been updated with new features and improved accessibility for all citizens.',
    image: heroImage1,
    date: '2026-02-01',
    category: 'Announcements',
  },
  {
    id: 2,
    title: 'Annual Strategic Planning Conference Highlights',
    excerpt: 'Key outcomes from this year\'s strategic planning conference with regional representatives and stakeholders.',
    image: heroImage2,
    date: '2026-01-28',
    category: 'Events',
  },
  {
    id: 3,
    title: 'Digital Transformation Initiative Receives Funding',
    excerpt: 'Major investments in technology infrastructure to improve public services delivery across all regions.',
    image: heroImage3,
    date: '2026-01-25',
    category: 'Technology',
  },
  {
    id: 4,
    title: 'Regional Development Plans Announced for 2026',
    excerpt: 'Comprehensive plans for regional development including infrastructure and social programs.',
    image: heroImage1,
    date: '2026-01-24',
    category: 'Development',
  },
  {
    id: 5,
    title: 'International Partnership Agreement Signed',
    excerpt: 'New bilateral agreement to strengthen cooperation in education and technology sectors.',
    image: heroImage2,
    date: '2026-01-22',
    category: 'International',
  },
  {
    id: 6,
    title: 'Public Service Awards Ceremony Celebrates Excellence',
    excerpt: 'Annual ceremony honoring outstanding public servants who have demonstrated exceptional dedication.',
    image: heroImage3,
    date: '2026-01-20',
    category: 'Events',
  },
];

const News = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = allNews.filter(
    (news) =>
      news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      news.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              {t('nav.news')}
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Stay updated with the latest announcements and developments
            </p>
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder={t('nav.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card border-0"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((news, idx) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group"
            >
              <Link
                to={`/news/${news.id}`}
                className="block bg-card rounded-xl overflow-hidden border border-border card-interactive"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {news.category}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {news.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-heading mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {news.excerpt}
                  </p>
                  <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                    {t('hero.readMore')}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No news found matching your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default News;
