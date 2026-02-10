import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { toast } from 'sonner';
import { CreditCard, CheckCircle, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/app/components/ui/dialog';

const categories = [
  { 
    name: 'On the Beats', 
    logo: '/logos/onthebeat.png',
    desc: 'Dance Performances', 
    events: [
      'Group - ₹500',
      'Duo - ₹350',
      'Solo - ₹200'
    ] 
  },
  { 
    name: 'Dramatix', 
    logo: '/logos/dramatix.png',
    desc: 'Theatre & Drama', 
    events: [
      'Theatre Play - ₹500',
      'Mono Acting - ₹200',
      'Script Writing - ₹200'
    ] 
  },
  { 
    name: 'Octaves', 
    logo: '/logos/octaves.png',
    desc: 'Music & Vocals', 
    events: [
      'Battle of Bands',
      'Solo Singing'
    ] 
  },
  { 
    name: 'Pixels', 
    logo: '/logos/pixels.png',
    desc: 'Photography & Film', 
    events: [
      'Short Film Contest',
      'Photography Contest'
    ] 
  },
  { 
    name: 'Palette', 
    logo: '/logos/palette.png',
    desc: 'Fine Arts & Painting', 
    events: [
      'Multiverse Art',
      'Anime Action Sequence'
    ] 
  },
];

export function InvictaPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    phone: '',
    event: '',
    teamSize: 'Individual',
  });
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'form' | 'processing' | 'success'>('form');
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPayment(true);
    setPaymentStep('form');
  };

  const handleDemoPayment = () => {
    setPaymentStep('processing');
    
    // Submit to Google Form using hidden iframe
    const params = new URLSearchParams({
      'entry.277810392': 'INVICTA',
      'entry.961865871': formData.name,
      'entry.900574156': formData.email,
      'entry.1482554008': formData.college,
      'entry.2020599197': formData.phone,
      'entry.1674202204': formData.event,
      'entry.569431371': formData.teamSize,
    });
    
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = `https://docs.google.com/forms/d/e/1FAIpQLSdfRjYcC57zeZ7HXe0XRElJlk_fCNL63e8816VkG-7gpJRu4w/formResponse?${params.toString()}`;
    document.body.appendChild(iframe);
    
    // Remove iframe after loading and show success
    setTimeout(() => {
      document.body.removeChild(iframe);
      setPaymentStep('success');
      toast.success('Payment Successful! Registration confirmed.');
    }, 2000);
  };

  const closePaymentModal = () => {
    setShowPayment(false);
    if (paymentStep === 'success') {
      setFormData({ name: '', email: '', college: '', phone: '', event: '', teamSize: 'Individual' });
    }
    setPaymentStep('form');
  };

  return (
    <div className="min-h-screen pt-24 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="logo-container mb-4">
            <img 
              src="/logos/invicta-hero.png" 
              alt="INVICTA" 
              className="logo-event logo-glow-gold"
            />
          </div>
          <p className="text-2xl text-[#B8B8B8]">Cultural Event - KG Reddy College of Engineering and Technology 2026</p>
        </motion.div>

        {/* Overview */}
        <Card className="mb-16 border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
          <CardHeader>
            <CardTitle className="text-3xl" style={{ color: '#7B3FA1' }}>Overview</CardTitle>
          </CardHeader>
          <CardContent className="text-[#B8B8B8] space-y-4">
            <p>
              INVICTA is the cultural extravaganza that celebrates art, music, dance, and drama. Express your creativity 
              and compete with the best talents from across the country.
            </p>
            <p>
              With celebrity performances, prizes worth ₹3 lakhs, and a stage to showcase your talent to thousands, 
              INVICTA is where culture meets celebration.
            </p>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#F4B01E' }}>
            Cultural Categories & Events
          </h2>
          <div className="space-y-12">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card 
                  className="border-2 neon-outline-gold overflow-hidden cursor-pointer md:cursor-default" 
                  style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}
                  onClick={() => setSelectedCategory(category)}
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-stretch`}>
                    <div className="md:w-2/5 flex items-center justify-center p-10">
                      <img 
                        src={category.logo} 
                        alt={category.name}
                        className="max-w-[400px] w-full h-auto object-contain"
                      />
                    </div>
                    <div className="md:w-3/5 p-8 flex flex-col justify-center">
                      <CardTitle className="mb-1" style={{ color: '#F4B01E' }}>{category.name}</CardTitle>
                      <CardDescription className="text-[#B8B8B8] mb-4">{category.desc}</CardDescription>
                      <h4 className="text-sm font-semibold mb-3" style={{ color: '#7B3FA1' }}>Events:</h4>
                      <ul className="space-y-2">
                        {category.events.map((event, i) => (
                          <li key={i} className="text-sm text-[#B8B8B8]">• {event}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Registration Form */}
        <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
          <CardHeader>
            <CardTitle className="text-3xl" style={{ color: '#7B3FA1' }}>Register Now</CardTitle>
            <CardDescription className="text-[#B8B8B8]">No payment required - Free registration</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#B8B8B8]">Full Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#B8B8B8]">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college" className="text-[#B8B8B8]">College Name *</Label>
                  <Input
                    id="college"
                    required
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#B8B8B8]">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="event" className="text-[#B8B8B8]">Select Event *</Label>
                  <Select value={formData.event} onValueChange={(value) => setFormData({ ...formData, event: value })}>
                    <SelectTrigger className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]">
                      <SelectValue placeholder="Choose an event" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {/* On the Beats - Dance */}
                      <SelectItem value="beats-group">On the Beats - Group Dance (₹500)</SelectItem>
                      <SelectItem value="beats-duo">On the Beats - Duo Dance (₹350)</SelectItem>
                      <SelectItem value="beats-solo">On the Beats - Solo Dance (₹200)</SelectItem>
                      {/* Dramatix */}
                      <SelectItem value="theatre-play">Dramatix - Theatre Play (₹500)</SelectItem>
                      <SelectItem value="mono-acting">Dramatix - Mono Acting (₹200)</SelectItem>
                      <SelectItem value="script-writing">Dramatix - Script Writing (₹200)</SelectItem>
                      {/* Octaves */}
                      <SelectItem value="battle-bands">Octaves - Battle of Bands</SelectItem>
                      <SelectItem value="solo-singing">Octaves - Solo Singing</SelectItem>
                      {/* Pixels */}
                      <SelectItem value="short-film">Pixels - Short Film Contest</SelectItem>
                      <SelectItem value="photography">Pixels - Photography Contest</SelectItem>
                      {/* Palette */}
                      <SelectItem value="multiverse-art">Palette - Multiverse Art</SelectItem>
                      <SelectItem value="anime-sequence">Palette - Anime Action Sequence</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamSize" className="text-[#B8B8B8]">Participation Type *</Label>
                  <Select value={formData.teamSize} onValueChange={(value) => setFormData({ ...formData, teamSize: value })}>
                    <SelectTrigger className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Individual">Individual</SelectItem>
                      <SelectItem value="Duo">Duo</SelectItem>
                      <SelectItem value="Group (3-5)">Group (3-5)</SelectItem>
                      <SelectItem value="Group (6-10)">Group (6-10)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full neon-outline-purple"
                style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
              >
                Proceed to Payment
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Payment Modal */}
        <Dialog open={showPayment} onOpenChange={closePaymentModal}>
          <DialogContent className="bg-[#0E0E12] border-2 border-[#F4B01E] max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl" style={{ color: '#7B3FA1' }}>
                {paymentStep === 'success' ? 'Payment Complete' : 'Payment Gateway'}
              </DialogTitle>
              <DialogDescription className="text-[#B8B8B8]">
                {paymentStep === 'form' && 'Demo Mode - No actual payment will be processed'}
                {paymentStep === 'processing' && 'Processing your payment...'}
                {paymentStep === 'success' && 'Your registration has been confirmed!'}
              </DialogDescription>
            </DialogHeader>
            
            {paymentStep === 'form' && (
              <div className="space-y-4 py-4">
                <div className="p-4 rounded-lg bg-[#14141A] border border-[#F4B01E]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#B8B8B8]">Event Registration</span>
                    <span className="text-[#7B3FA1] font-bold">₹299</span>
                  </div>
                  <div className="text-sm text-[#B8B8B8]">
                    {formData.event || 'Selected Event'} - {formData.teamSize}
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-[#B8B8B8]">Card Number</Label>
                    <Input 
                      placeholder="4242 4242 4242 4242" 
                      className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                      defaultValue="4242 4242 4242 4242"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-[#B8B8B8]">Expiry</Label>
                      <Input 
                        placeholder="MM/YY" 
                        className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                        defaultValue="12/28"
                      />
                    </div>
                    <div>
                      <Label className="text-[#B8B8B8]">CVV</Label>
                      <Input 
                        placeholder="123" 
                        className="bg-[#14141A] border-yellow-900 text-[#F2F2F2]"
                        defaultValue="123"
                      />
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={handleDemoPayment}
                  className="w-full neon-outline-purple"
                  style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pay ₹299 (Demo)
                </Button>
                
                <p className="text-xs text-center text-[#B8B8B8]">
                  🔒 This is a demo payment. No real transaction will occur.
                </p>
              </div>
            )}
            
            {paymentStep === 'processing' && (
              <div className="py-12 flex flex-col items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin" style={{ color: '#F4B01E' }} />
                <p className="mt-4 text-[#B8B8B8]">Processing payment...</p>
              </div>
            )}
            
            {paymentStep === 'success' && (
              <div className="py-8 flex flex-col items-center justify-center">
                <CheckCircle className="h-16 w-16" style={{ color: '#22c55e' }} />
                <p className="mt-4 text-lg font-semibold" style={{ color: '#7B3FA1' }}>Payment Successful!</p>
                <p className="text-[#B8B8B8] text-center mt-2">
                  Confirmation email sent to {formData.email}
                </p>
                <Button 
                  onClick={closePaymentModal}
                  className="mt-6 neon-outline-purple"
                  style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
                >
                  Done
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Mobile Category Details Overlay */}
        <Dialog open={selectedCategory !== null} onOpenChange={() => setSelectedCategory(null)}>
          <DialogContent className="bg-[#0E0E12] border-2 border-[#F4B01E] max-w-md">
            {selectedCategory && (
              <>
                <DialogHeader>
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-32 h-32 mb-4 flex items-center justify-center">
                      <img 
                        src={selectedCategory.logo} 
                        alt={selectedCategory.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <DialogTitle className="text-2xl text-center" style={{ color: '#F4B01E' }}>
                      {selectedCategory.name}
                    </DialogTitle>
                    <DialogDescription className="text-center text-[#B8B8B8]">
                      {selectedCategory.desc}
                    </DialogDescription>
                  </div>
                </DialogHeader>
                <div className="py-4">
                  <h4 className="text-sm font-semibold mb-3 text-[#B8B8B8] text-center">Events:</h4>
                  <ul className="space-y-2">
                    {selectedCategory.events.map((event, i) => (
                      <li key={i} className="text-sm text-[#B8B8B8] text-center">• {event}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
