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

const clubs = [
  { 
    name: 'IoT Club', 
    logo: '/logos/iot.png',
    desc: 'The IoT Club conducts competitions from basic sensor quizzes and simulations to smart-system design, physical prototyping, and integrated IoT innovation challenges. Students gain experience in circuit design, coding, hardware–software integration, and real-time monitoring while solving real-world connectivity problems.', 
    events: [
      '1st Years: IoT Brainstorm',
      '2nd Years: IoT Ideate',
      '3rd Years: IoT Innovate'
    ] 
  },
  { 
    name: '3D Printing Club', 
    logo: '/logos/3d.png',
    desc: 'This club conducts design-to-prototype competitions that progress from basic CAD drawing to mechanical assembly creation and full innovation-driven 3D-printed solutions. The events encourage creativity, engineering design thinking, functional prototyping, and practical manufacturing knowledge through hands-on technical challenges.', 
    events: [
      '1st Years: Draw and Dominate',
      '2nd Years: Sketch to Structure',
      '3rd Years: Print Arena'
    ] 
  },
  { 
    name: 'Web & App Development Club', 
    logo: '/logos/app_web.png',
    desc: 'This club conducts design and development competitions such as UI redesign, landing-page creation, website cloning, API-based applications, and full-stack project building. Through these challenges, students strengthen practical web development skills, user-experience thinking, collaboration, and innovation aligned with real-world software development practices.', 
    events: [
      '1st Years: Level 1 - Tuning your UI, Level 2 - Web Wizards',
      '2nd Years: Level 1 - Web Mirroring, Level 2 - API Mastery',
      '3rd Years: Tech Stack Showdown'
    ] 
  },
  { 
    name: 'AI Club', 
    logo: '/logos/ai.png',
    desc: 'The AI Club organizes logical quizzes, QR-based treasure hunts, and AI-assisted website cloning competitions across beginner to advanced levels. These events enhance reasoning, technical understanding, teamwork, and structured problem-solving while introducing students to practical AI-related development and analytical thinking.', 
    events: [
      'Treasure Hunt (1st, 2nd, 3rd Years)',
      'Quiz (1st, 2nd Years)',
      'Cloning of Existing Web App using AI Tools (1st, 2nd, 3rd Years)'
    ] 
  },
  { 
    name: 'Blockchain Club', 
    logo: '/logos/block_chain.png',
    desc: 'The Blockchain Club organizes competitions ranging from beginner-level quizzes and presentations to logical hash challenges and advanced smart contract tournaments. These events help students explore real-world blockchain concepts, security, and coding practices while building analytical thinking, creativity, and teamwork across different academic levels.', 
    events: [
      '1st Years: Block Battle - Level 1: Trivia, Level 2: Design, Victory',
      '2nd Years: Blockchain Hash Hunt',
      '3rd Years: Blockchain Tournament - Level 1: Trivia, Level 2: Smart Contract, Level 3: Use Case Challenge'
    ] 
  },
  { 
    name: 'Data Science Club', 
    logo: '/logos/data_science.png',
    desc: 'The Data Science Club hosts competitions focused on dashboard visualization, Python logic problem-solving, and real-world machine learning challenges. These activities enable students to analyze data, generate insights, apply predictive models, and present results effectively while developing teamwork and analytical reasoning skills.', 
    events: [
      '1st Years: Power BI Pioneers',
      '2nd Years: Python Treasure Hunt',
      '3rd Years: Data Science Trailblazers'
    ] 
  },
  { 
    name: 'Green Construction Club', 
    logo: '/logos/gcc.png',
    desc: 'The Green Construction Club promotes competitions and activities centered on sustainable building practices, eco-friendly materials, and resource-efficient design. These initiatives encourage environmental responsibility, innovation in construction methods, and awareness of real-world sustainability challenges within the built environment.', 
    events: [
      'Project Modelling (1st, 2nd Years)',
      'Poster Presentation (1st, 2nd, 3rd Years)',
      'Quiz on Green Building Construction (1st, 2nd, 3rd Years)',
      'Revit Competition (3rd Years)',
      'AutoCAD 3D & 2D (2nd Years)'
    ] 
  },
];

export function IkarusPage() {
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
  const [selectedClub, setSelectedClub] = useState<typeof clubs[0] | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPayment(true);
    setPaymentStep('form');
  };

  const handleDemoPayment = () => {
    setPaymentStep('processing');
    
    // Submit to Google Form using hidden iframe
    const params = new URLSearchParams({
      'entry.277810392': 'IKARUS',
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
              src="/logos/ikarus-hero.png" 
              alt="IKARUS" 
              className="logo-event logo-glow"
            />
          </div>
          <p className="text-2xl text-[#B8B8B8]">Technical Event - KG Reddy College of Engineering and Technology 2026</p>
        </motion.div>

        {/* Overview */}
        <Card className="mb-16 border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
          <CardHeader>
            <CardTitle className="text-3xl" style={{ color: '#F4B01E' }}>Overview</CardTitle>
          </CardHeader>
          <CardContent className="text-[#B8B8B8] space-y-4">
            <p>
              IKARUS is the technical wing of our annual fest, showcasing cutting-edge technology and innovation. 
              Participate in hackathons, workshops, and competitions across 7 specialized clubs.
            </p>
            <p>
              With prizes worth ₹5 lakhs, workshops by industry experts, and networking opportunities with top tech companies, 
              IKARUS is your gateway to the future of technology.
            </p>
          </CardContent>
        </Card>

        {/* Clubs */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#7B3FA1' }}>
            Technical Clubs & Events
          </h2>
          <div className="space-y-12">
            {clubs.map((club, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card 
                  className="border-2 neon-outline-purple overflow-hidden cursor-pointer md:cursor-default" 
                  style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
                  onClick={() => setSelectedClub(club)}
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-stretch`}>
                    <div className="md:w-2/5 flex items-center justify-center p-10">
                      <img 
                        src={club.logo} 
                        alt={club.name}
                        className="max-w-[400px] max-h-[150px] w-full h-auto object-contain"
                      />
                    </div>
                    <div className="md:w-3/5 p-8 flex flex-col justify-center">
                      <CardTitle className="mb-1" style={{ color: '#7B3FA1' }}>{club.name}</CardTitle>
                      <CardDescription className="text-[#B8B8B8] mb-4">{club.desc}</CardDescription>
                      <h4 className="text-sm font-semibold mb-3" style={{ color: '#F4B01E' }}>Events:</h4>
                      <ul className="space-y-2">
                        {club.events.map((event, i) => (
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
        <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
          <CardHeader>
            <CardTitle className="text-3xl" style={{ color: '#F4B01E' }}>Register Now</CardTitle>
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
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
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
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college" className="text-[#B8B8B8]">College Name *</Label>
                  <Input
                    id="college"
                    required
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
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
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="event" className="text-[#B8B8B8]">Select Event *</Label>
                  <Select value={formData.event} onValueChange={(value) => setFormData({ ...formData, event: value })}>
                    <SelectTrigger className="bg-[#14141A] border-purple-900 text-[#F2F2F2]">
                      <SelectValue placeholder="Choose an event" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {/* IoT Club */}
                      <SelectItem value="iot-brainstorm">IoT Club - IoT Brainstorm (1st Year)</SelectItem>
                      <SelectItem value="iot-ideate">IoT Club - IoT Ideate (2nd Year)</SelectItem>
                      <SelectItem value="iot-innovate">IoT Club - IoT Innovate (3rd Year)</SelectItem>
                      {/* 3D Printing Club */}
                      <SelectItem value="draw-dominate">3D Printing - Draw and Dominate (1st Year)</SelectItem>
                      <SelectItem value="sketch-structure">3D Printing - Sketch to Structure (2nd Year)</SelectItem>
                      <SelectItem value="print-arena">3D Printing - Print Arena (3rd Year)</SelectItem>
                      {/* Web & App Development Club */}
                      <SelectItem value="tuning-ui">Web Dev - Tuning your UI (1st Year)</SelectItem>
                      <SelectItem value="web-wizards">Web Dev - Web Wizards (1st Year)</SelectItem>
                      <SelectItem value="web-mirroring">Web Dev - Web Mirroring (2nd Year)</SelectItem>
                      <SelectItem value="api-mastery">Web Dev - API Mastery (2nd Year)</SelectItem>
                      <SelectItem value="tech-stack-showdown">Web Dev - Tech Stack Showdown (3rd Year)</SelectItem>
                      {/* AI Club */}
                      <SelectItem value="ai-treasure-hunt">AI Club - Treasure Hunt (All Years)</SelectItem>
                      <SelectItem value="ai-quiz">AI Club - Quiz (1st & 2nd Year)</SelectItem>
                      <SelectItem value="ai-cloning">AI Club - Web App Cloning using AI (All Years)</SelectItem>
                      {/* Data Science Club */}
                      <SelectItem value="powerbi-pioneers">Data Science - Power BI Pioneers (1st Year)</SelectItem>
                      <SelectItem value="python-treasure">Data Science - Python Treasure Hunt (2nd Year)</SelectItem>
                      <SelectItem value="ds-trailblazers">Data Science - Data Science Trailblazers (3rd Year)</SelectItem>
                      {/* Blockchain Club */}
                      <SelectItem value="block-battle">Blockchain - Block Battle (1st Year)</SelectItem>
                      <SelectItem value="hash-hunt">Blockchain - Hash Hunt (2nd Year)</SelectItem>
                      <SelectItem value="blockchain-tournament">Blockchain - Tournament (3rd Year)</SelectItem>
                      {/* Green Construction Club */}
                      <SelectItem value="project-modelling">Green Construction - Project Modelling (1st & 2nd Year)</SelectItem>
                      <SelectItem value="poster-presentation">Green Construction - Poster Presentation (All Years)</SelectItem>
                      <SelectItem value="green-quiz">Green Construction - Quiz (All Years)</SelectItem>
                      <SelectItem value="revit-competition">Green Construction - Revit Competition (3rd Year)</SelectItem>
                      <SelectItem value="autocad">Green Construction - AutoCAD 3D & 2D (2nd Year)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamSize" className="text-[#B8B8B8]">Participation Type *</Label>
                  <Select value={formData.teamSize} onValueChange={(value) => setFormData({ ...formData, teamSize: value })}>
                    <SelectTrigger className="bg-[#14141A] border-purple-900 text-[#F2F2F2]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Individual">Individual</SelectItem>
                      <SelectItem value="Team of 2">Team of 2</SelectItem>
                      <SelectItem value="Team of 3">Team of 3</SelectItem>
                      <SelectItem value="Team of 4">Team of 4</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button
                type="submit"
                className="w-full neon-outline-gold"
                style={{ backgroundColor: '#F4B01E', color: '#000000' }}
              >
                Proceed to Payment
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Payment Modal */}
        <Dialog open={showPayment} onOpenChange={closePaymentModal}>
          <DialogContent className="bg-[#0E0E12] border-2 border-[#7B3FA1] max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl" style={{ color: '#F4B01E' }}>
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
                <div className="p-4 rounded-lg bg-[#14141A] border border-[#7B3FA1]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#B8B8B8]">Event Registration</span>
                    <span className="text-[#F4B01E] font-bold">₹299</span>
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
                      className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                      defaultValue="4242 4242 4242 4242"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-[#B8B8B8]">Expiry</Label>
                      <Input 
                        placeholder="MM/YY" 
                        className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                        defaultValue="12/28"
                      />
                    </div>
                    <div>
                      <Label className="text-[#B8B8B8]">CVV</Label>
                      <Input 
                        placeholder="123" 
                        className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                        defaultValue="123"
                      />
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={handleDemoPayment}
                  className="w-full neon-outline-gold"
                  style={{ backgroundColor: '#F4B01E', color: '#000000' }}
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
                <Loader2 className="h-12 w-12 animate-spin" style={{ color: '#7B3FA1' }} />
                <p className="mt-4 text-[#B8B8B8]">Processing payment...</p>
              </div>
            )}
            
            {paymentStep === 'success' && (
              <div className="py-8 flex flex-col items-center justify-center">
                <CheckCircle className="h-16 w-16" style={{ color: '#22c55e' }} />
                <p className="mt-4 text-lg font-semibold" style={{ color: '#F4B01E' }}>Payment Successful!</p>
                <p className="text-[#B8B8B8] text-center mt-2">
                  Confirmation email sent to {formData.email}
                </p>
                <Button 
                  onClick={closePaymentModal}
                  className="mt-6 neon-outline-gold"
                  style={{ backgroundColor: '#F4B01E', color: '#000000' }}
                >
                  Done
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Mobile Club Details Overlay */}
        <Dialog open={selectedClub !== null} onOpenChange={() => setSelectedClub(null)}>
          <DialogContent className="bg-[#0E0E12] border-2 border-[#7B3FA1] max-w-md">
            {selectedClub && (
              <>
                <DialogHeader>
                  <div className="flex flex-col items-center mb-4">
                    <div className="w-32 h-32 mb-4 flex items-center justify-center">
                      <img 
                        src={selectedClub.logo} 
                        alt={selectedClub.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <DialogTitle className="text-2xl text-center" style={{ color: '#7B3FA1' }}>
                      {selectedClub.name}
                    </DialogTitle>
                    <DialogDescription className="text-center text-[#B8B8B8]">
                      {selectedClub.desc}
                    </DialogDescription>
                  </div>
                </DialogHeader>
                <div className="py-4">
                  <h4 className="text-sm font-semibold mb-3 text-[#B8B8B8] text-center">Events:</h4>
                  <ul className="space-y-2">
                    {selectedClub.events.map((event, i) => (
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
