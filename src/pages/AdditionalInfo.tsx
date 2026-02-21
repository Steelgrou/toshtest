import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Info, FileText, HelpCircle, ExternalLink } from 'lucide-react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'How can I submit a request or complaint?',
    answer: 'You can submit requests through our Contact page or visit any of our regional offices. All submissions are processed within 5-7 business days.',
  },
  {
    question: 'What documents do I need for registration?',
    answer: 'Required documents typically include a valid ID, proof of address, and any relevant supporting documentation. Specific requirements vary by service type.',
  },
  {
    question: 'How can I track my application status?',
    answer: 'Application status can be tracked through our online portal using your reference number, or by contacting our customer service line.',
  },
  {
    question: 'What are your office hours?',
    answer: 'Our offices are open Monday through Friday, 9:00 AM to 6:00 PM. Some services may be available online 24/7.',
  },
  {
    question: 'How do I obtain certified copies of documents?',
    answer: 'Certified copies can be requested online or in person at any regional office. Processing typically takes 3-5 business days.',
  },
];

const resources = [
  {
    title: 'User Guide',
    description: 'Complete guide to using our online services',
    icon: FileText,
  },
  {
    title: 'FAQ Database',
    description: 'Comprehensive answers to common questions',
    icon: HelpCircle,
  },
  {
    title: 'Service Standards',
    description: 'Our commitment to quality service delivery',
    icon: Info,
  },
];

const AdditionalInfo = () => {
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
              {t('nav.info')}
            </h1>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Find helpful resources and answers to common questions
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-wide py-12 lg:py-16">
        {/* Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="font-display text-2xl font-semibold text-heading mb-6">Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {resources.map((resource, idx) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="bg-card rounded-xl border border-border p-6 hover:border-primary/30 transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-heading mb-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                  <Button variant="ghost" size="sm" className="gap-2 p-0 h-auto text-primary">
                    Learn more
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <h2 className="font-display text-2xl font-semibold text-heading mb-6">
            Frequently Asked Questions
          </h2>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-border last:border-0">
                  <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-muted/50">
                    <span className="font-medium text-heading">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AdditionalInfo;
