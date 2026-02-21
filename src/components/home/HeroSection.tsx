import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import heroImage1 from '@/assets/hero-1.jpg';
import heroImage2 from '@/assets/hero-2.jpg';
import heroImage3 from '@/assets/hero-3.jpg';

const newsItems = [
  {
    id: 1,
    title: 'New Government Portal Launches',
    excerpt: 'The official government portal has been updated with new features and improved accessibility.',
    image: heroImage1,
    date: '2026-02-01',
  },
  {
    id: 2,
    title: 'Annual Conference Highlights',
    excerpt: 'Key outcomes from this year\'s strategic planning conference with regional representatives.',
    image: heroImage2,
    date: '2026-01-28',
  },
  {
    id: 3,
    title: 'Digital Transformation Initiative',
    excerpt: 'Major investments in technology infrastructure to improve public services delivery.',
    image: heroImage3,
    date: '2026-01-25',
  },
];

const sideNewsItems = [
  {
    id: 4,
    title: 'Regional Development Plans Announced',
    image: heroImage1,
    date: '2026-01-24',
  },
  {
    id: 5,
    title: 'International Partnership Agreement',
    image: heroImage2,
    date: '2026-01-22',
  },
  {
    id: 6,
    title: 'Public Service Awards Ceremony',
    image: heroImage3,
    date: '2026-01-20',
  },
  {
    id: 7,
    title: 'Infrastructure Modernization Update',
    image: heroImage1,
    date: '2026-01-18',
  },
];

export function HeroSection() {
  const { t } = useTranslation();
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative bg-surface-subtle">
      <div className="container-wide py-8 lg:py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="font-display text-2xl lg:text-3xl font-semibold text-heading">
            {t('hero.latestNews')}
          </h2>
          <Link to="/news">
            <Button variant="ghost" className="gap-2 text-primary hover:text-white">
              {t('hero.viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Slider */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 relative group"
          >
            <Swiper
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              modules={[Navigation, Pagination, Autoplay, EffectFade]}
              effect="fade"
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop={true}
              className="rounded-2xl overflow-hidden aspect-[16/10]"
            >
              {newsItems.map((item) => (
                <SwiperSlide key={item.id}>
                  <Link to={`/news/${item.id}`} className="block relative h-full">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="news-overlay" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-primary-foreground">
                      <span className="text-sm opacity-80 mb-2 block">{item.date}</span>
                      <h3 className="font-display text-xl lg:text-2xl font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm lg:text-base opacity-90 line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Buttons */}
            <Button
              variant="secondary"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
              {newsItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => swiperRef.current?.slideTo(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeIndex === idx 
                      ? 'w-6 bg-primary-foreground' 
                      : 'bg-primary-foreground/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Side News Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {sideNewsItems.map((item, idx) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="relative rounded-xl overflow-hidden aspect-square group card-interactive"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 text-primary-foreground">
                  <p className="text-xs font-medium line-clamp-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
