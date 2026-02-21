import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, FileText, Download, Eye, Calendar } from 'lucide-react';
import { Layout } from '@/components/layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const documents = [
  {
    id: 1,
    title: 'Annual Budget Report 2026',
    category: 'Financial',
    date: '2026-01-15',
    size: '2.4 MB',
    type: 'PDF',
  },
  {
    id: 2,
    title: 'Regulatory Framework Guidelines',
    category: 'Legal',
    date: '2026-01-10',
    size: '1.8 MB',
    type: 'PDF',
  },
  {
    id: 3,
    title: 'Strategic Development Plan 2026-2030',
    category: 'Planning',
    date: '2025-12-20',
    size: '5.2 MB',
    type: 'PDF',
  },
  {
    id: 4,
    title: 'Public Service Standards',
    category: 'Operations',
    date: '2025-12-15',
    size: '890 KB',
    type: 'PDF',
  },
  {
    id: 5,
    title: 'Environmental Protection Act',
    category: 'Legal',
    date: '2025-11-30',
    size: '1.2 MB',
    type: 'PDF',
  },
  {
    id: 6,
    title: 'Infrastructure Investment Report',
    category: 'Financial',
    date: '2025-11-15',
    size: '3.6 MB',
    type: 'PDF',
  },
];

const categories = ['All', 'Financial', 'Legal', 'Planning', 'Operations'];

const Documents = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
              {t('documents.title')}
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              {t('documents.subtitle')}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-wide py-12 lg:py-16">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('nav.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Documents List */}
        <div className="space-y-4">
          {filteredDocuments.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 lg:p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-heading mb-1">{doc.title}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-muted text-xs font-medium">
                    {doc.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {doc.date}
                  </span>
                  <span>{doc.size}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Eye className="h-4 w-4" />
                  {t('documents.viewOnline')}
                </Button>
                <Button variant="default" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  {t('documents.download')}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredDocuments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No documents found matching your criteria.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Documents;
