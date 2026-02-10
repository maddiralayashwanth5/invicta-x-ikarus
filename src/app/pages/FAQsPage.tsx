import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/app/components/ui/accordion';

const faqs = [
  {
    category: 'General',
    questions: [
      { q: 'When is IKARUS × INVICTA 2026?', a: 'The fest is scheduled for March 15-16, 2026.' },
      { q: 'Where is the venue?', a: 'KG Reddy College of Engineering and Technology, Hyderabad, Telangana.' },
      { q: 'Who can participate?', a: 'Students from any college across India can participate in both technical and cultural events.' },
      { q: 'Is there any registration fee?', a: 'No, registration is completely free for all events.' },
    ],
  },
  {
    category: 'IKARUS (Technical)',
    questions: [
      { q: 'Can I participate in multiple technical events?', a: 'Yes, you can register for multiple events as long as timings don\'t clash.' },
      { q: 'Do I need to bring my own laptop for hackathons?', a: 'Yes, participants must bring their own laptops and necessary equipment.' },
      { q: 'Are there prizes for technical events?', a: 'Yes, prizes worth ₹5 lakhs are distributed across all technical competitions.' },
      { q: 'Can we form teams from different colleges?', a: 'Yes, inter-college teams are allowed for all team events.' },
    ],
  },
  {
    category: 'INVICTA (Cultural)',
    questions: [
      { q: 'What is the maximum team size for group events?', a: 'It varies by event. Dance groups can have up to 10 members, drama teams up to 8.' },
      { q: 'Can I participate in both solo and group events?', a: 'Yes, you can participate in multiple events across categories.' },
      { q: 'Are there any theme restrictions for performances?', a: 'Themes should be appropriate for a college audience. Explicit content is not allowed.' },
      { q: 'Will accommodation be provided?', a: 'Limited accommodation is available on a first-come-first-serve basis. Please indicate in your registration.' },
    ],
  },
  {
    category: 'Registration & Payment',
    questions: [
      { q: 'How do I register?', a: 'Use the registration forms on the IKARUS or INVICTA pages. You\'ll receive a confirmation email.' },
      { q: 'Is there any entry fee?', a: 'No, all events are free to enter. There are no hidden charges.' },
      { q: 'Can I cancel my registration?', a: 'Yes, you can cancel up to 7 days before the event by emailing fest@kgrcet.ac.in.' },
      { q: 'Will I receive a participation certificate?', a: 'Yes, all participants will receive digital certificates after the event.' },
    ],
  },
];

export function FAQsPage() {
  return (
    <div className="min-h-screen pt-24 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span style={{ color: '#7B3FA1' }}>Frequently Asked </span>
            <span style={{ color: '#F4B01E' }}>Questions</span>
          </h1>
          <p className="text-xl text-[#B8B8B8]">Find answers to common questions about IKARUS × INVICTA 2026</p>
        </motion.div>

        <div className="space-y-8">
          {faqs.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <h2 className="text-2xl font-bold mb-4" style={{ color: catIndex % 2 === 0 ? '#7B3FA1' : '#F4B01E' }}>
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`${catIndex}-${index}`}
                    className="border rounded-lg px-4"
                    style={{ 
                      backgroundColor: '#0E0E12', 
                      borderColor: catIndex % 2 === 0 ? '#7B3FA1' : '#F4B01E' 
                    }}
                  >
                    <AccordionTrigger className="text-left text-[#B8B8B8] hover:text-white">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-[#B8B8B8]">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="p-8 rounded-lg border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#F4B01E' }}>Still have questions?</h3>
            <p className="text-[#B8B8B8] mb-4">
              Can't find the answer you're looking for? Please reach out to our support team.
            </p>
            <a 
              href="/contact" 
              className="inline-block px-6 py-3 rounded-lg neon-outline-gold" 
              style={{ backgroundColor: '#F4B01E', color: '#000000' }}
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
