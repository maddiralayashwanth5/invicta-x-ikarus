import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Button } from '@/app/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/app/components/ui/card';
import { CountdownTimer } from '@/app/components/CountdownTimer';
import { Code2, Palette, Bell, Users, Calendar, Trophy } from 'lucide-react';
import { useRef } from 'react';

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  // Parallax transforms for different layers
  const eagleY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const eagleScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const sideImagesY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background Layers */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            background: `radial-gradient(circle at 20% 50%, #7B3FA1 0%, transparent 50%),
                        radial-gradient(circle at 80% 50%, #F4B01E 0%, transparent 50%)`
          }}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />

        <motion.div
          className="absolute top-20 left-10 w-40 h-40 rounded-full opacity-20"
          style={{ backgroundColor: '#7B3FA1', filter: 'blur(60px)' }}
          animate={{
            y: [0, 30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute bottom-20 right-10 w-60 h-60 rounded-full opacity-20"
          style={{ backgroundColor: '#F4B01E', filter: 'blur(80px)' }}
          animate={{
            y: [0, -40, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-none mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative flex flex-col items-center justify-center pt-20" style={{ minHeight: '865px' }}>
              {/* Purple side - floating left with parallax */}
              <motion.img 
                src="/logos/purple-side.png" 
                alt="" 
                className="absolute z-0 pointer-events-none floating-purple hidden md:block"
                style={{ 
                  height: '80%',
                  width: 'auto',
                  left: '0',
                  top: '20%',
                  y: sideImagesY
                }}
              />
              {/* Orange side - floating right with parallax */}
              <motion.img 
                src="/logos/orange-side.png" 
                alt="" 
                className="absolute z-0 pointer-events-none floating-orange hidden md:block"
                style={{ 
                  height: '80%',
                  width: 'auto',
                  right: '0',
                  top: '20%',
                  opacity: 0.6,
                  y: sideImagesY
                }}
              />
              {/* Eagle overlay - intro animation: starts large and centered, moves back */}
              <motion.img 
                src="/logos/eagle.png" 
                alt="" 
                className="absolute z-10 pointer-events-none"
                initial={{ 
                  opacity: 1,
                  scale: 1.5,
                  z: 100
                }}
                animate={{ 
                  opacity: 0.4,
                  scale: 1,
                  z: 0
                }}
                transition={{ 
                  duration: 2,
                  delay: 0.5,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                style={{ 
                  maxHeight: '100vh',
                  maxWidth: '100vw',
                  width: 'auto',
                  height: 'auto',
                  top: '38%',
                  left: '50%',
                  translateX: '-50%',
                  translateY: '-50%',
                  rotateX: 5,
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5)) drop-shadow(0 10px 20px rgba(123, 63, 161, 0.3))'
                }}
              />
              {/* Logos with 3D split animation - IKARUS from center to left */}
              <div className="relative z-20 flex flex-row items-center justify-center gap-2 sm:gap-4" style={{ perspective: '1000px' }}>
                <motion.img 
                  src="/logos/ikarus-hero.png" 
                  alt="IKARUS" 
                  className="logo-glow"
                  initial={{ 
                    x: '50%',
                    opacity: 0,
                    rotateY: -30,
                    z: -100
                  }}
                  animate={{ 
                    x: 0,
                    opacity: 1,
                    rotateY: 0,
                    z: 0
                  }}
                  transition={{ 
                    duration: 1.5,
                    delay: 1.5,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  style={{ width: 'clamp(150px, 30vw, 440px)', height: 'auto' }}
                />
                <motion.span 
                  className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 2.5 }}
                >
                  ×
                </motion.span>
                {/* INVICTA from center to right */}
                <motion.img 
                  src="/logos/invicta-hero.png" 
                  alt="INVICTA" 
                  className="logo-glow-gold"
                  initial={{ 
                    x: '-50%',
                    opacity: 0,
                    rotateY: 30,
                    z: -100
                  }}
                  animate={{ 
                    x: 0,
                    opacity: 1,
                    rotateY: 0,
                    z: 0
                  }}
                  transition={{ 
                    duration: 1.5,
                    delay: 1.5,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  style={{ width: 'clamp(150px, 30vw, 440px)', height: 'auto', position: 'relative', top: '-17px', left: '-5%' }}
                />
              </div>
              {/* Text on top of eagle - fade in after logo reveal */}
              <motion.p 
                className="relative z-20 text-xl md:text-2xl font-semibold mt-4 mb-2"
                style={{ color: '#F4B01E' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3 }}
              >
                March 10th - 13th
              </motion.p>
              <motion.p 
                className="relative z-20 text-2xl md:text-3xl text-white font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3.1 }}
              >
                2026
              </motion.p>
              <motion.p 
                className="relative z-20 text-lg text-white font-bold mb-4 max-w-2xl mx-auto text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3.2 }}
              >
                Where Innovation Meets Inspiration - KG Reddy College's Premier Technical & Cultural Fest
              </motion.p>
              {/* CTAs inside hero - fade in after text */}
              <motion.div 
                className="relative z-20 flex flex-col sm:flex-row gap-4 justify-center mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3.4 }}
              >
                <Link to="/ikarus">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto neon-outline-purple"
                    style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
                  >
                    <Code2 className="mr-2" />
                    Explore IKARUS
                  </Button>
                </Link>
                <Link to="/invicta">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto neon-outline-gold"
                    style={{ backgroundColor: '#F4B01E', color: '#000000' }}
                  >
                    <Palette className="mr-2" />
                    Explore INVICTA
                  </Button>
                </Link>
              </motion.div>
              {/* Countdown Timer inside hero - fade in last */}
              <motion.div 
                className="relative z-20 mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 3.6 }}
              >
                <h2 className="text-xl text-white font-bold mb-6">Event Starts In:</h2>
                <CountdownTimer />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Selection Cards */}
      <section className="max-w-7xl mx-auto px-4 py-20 space-y-16">
        {/* IKARUS - Technical: Image Left, Content Right */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Card 
            className="neon-outline-purple border-2 overflow-hidden"
            style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
          >
            <div className="flex flex-col md:flex-row items-stretch">
              <div className="md:w-1/2 flex items-center justify-center p-10">
                <img 
                  src="/logos/ikarus-hero.png" 
                  alt="IKARUS" 
                  className="logo-glow max-w-[400px] w-full h-auto"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <CardDescription className="text-[#B8B8B8] mb-1 text-sm uppercase tracking-wider">
                  Technical Events & Competitions
                </CardDescription>
                <p className="text-[#B8B8B8] mt-3 mb-5 leading-relaxed">
                  Dive into the world of cutting-edge technology with competitions in AI, Web Development, 
                  Blockchain, IoT, and more. Showcase your technical prowess!
                </p>
                <ul className="space-y-2 mb-6">
                  {['7 Technical Clubs', '20+ Events', 'Workshops & Hackathons', 'Cash Prizes'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[#B8B8B8]">
                      <Trophy size={16} style={{ color: '#7B3FA1' }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/ikarus">
                  <Button 
                    className="neon-outline-purple"
                    style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
                  >
                    Explore Technical Events
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* INVICTA - Cultural: Content Left, Image Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Card 
            className="neon-outline-gold border-2 overflow-hidden"
            style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}
          >
            <div className="flex flex-col md:flex-row-reverse items-stretch">
              <div className="md:w-1/2 flex items-center justify-center p-10">
                <img 
                  src="/logos/invicta-hero.png" 
                  alt="INVICTA" 
                  className="logo-glow-gold max-w-[400px] w-full h-auto"
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <CardDescription className="text-[#B8B8B8] mb-1 text-sm uppercase tracking-wider">
                  Cultural Events & Performances
                </CardDescription>
                <p className="text-[#B8B8B8] mt-3 mb-5 leading-relaxed">
                  Express your creativity through art, music, dance, and drama. Join us for an 
                  unforgettable celebration of culture and talent!
                </p>
                <ul className="space-y-2 mb-6">
                  {['5 Cultural Categories', '15+ Events', 'Live Performances', 'Celebrity Guests'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[#B8B8B8]">
                      <Trophy size={16} style={{ color: '#F4B01E' }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/invicta">
                  <Button 
                    className="neon-outline-gold"
                    style={{ backgroundColor: '#F4B01E', color: '#000000' }}
                  >
                    Explore Cultural Events
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* About College Preview */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card 
            className="border-2"
            style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
          >
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-2" style={{ color: '#F4B01E' }}>
                About KG Reddy College
              </CardTitle>
              <CardDescription className="text-[#B8B8B8]">
                Excellence in Engineering Education
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-[#B8B8B8] text-center max-w-3xl mx-auto mb-6">
                KG Reddy College of Engineering and Technology has been a pioneer in technical education 
                for over two decades. Our annual fest IKARUS × INVICTA brings together the brightest minds 
                and creative talents from across the nation.
              </p>
              <div className="flex justify-center">
                <Link to="/about">
                  <Button 
                    variant="outline"
                    className="neon-outline-gold"
                    style={{ borderColor: '#F4B01E', color: '#F4B01E' }}
                  >
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Live Announcements */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Bell className="neon-glow-gold" style={{ color: '#F4B01E' }} />
              <h2 className="text-3xl font-bold" style={{ color: '#7B3FA1' }}>
                Live Announcements
              </h2>
            </div>
          </div>

          <div className="grid gap-4">
            {[
              { title: 'Registration Now Open!', date: 'Jan 20, 2026', desc: 'Early bird registration is now live. Register before Feb 1st to get exclusive benefits!' },
              { title: 'Workshop Schedule Released', date: 'Jan 18, 2026', desc: 'Check out our technical workshops schedule. Limited seats available!' },
              { title: 'Celebrity Guest Announcement', date: 'Jan 15, 2026', desc: 'Stay tuned for our special celebrity guest announcement this Friday!' },
            ].map((announcement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card 
                  className="border neon-outline-purple"
                  style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1" style={{ color: '#F4B01E' }}>
                          {announcement.title}
                        </h3>
                        <p className="text-sm text-[#B8B8B8] mb-2">{announcement.desc}</p>
                        <p className="text-xs text-[#B8B8B8]">{announcement.date}</p>
                      </div>
                      <Calendar size={20} style={{ color: '#7B3FA1' }} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Committee Preview */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Users size={48} className="mx-auto mb-4" style={{ color: '#F4B01E' }} />
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#7B3FA1' }}>
            Meet Our Organizing Committee
          </h2>
          <p className="text-[#B8B8B8] mb-8 max-w-2xl mx-auto">
            Dedicated students and faculty working tirelessly to make IKARUS × INVICTA 2026 
            an unforgettable experience.
          </p>
          <Link to="/committee">
            <Button 
              size="lg"
              className="neon-outline-purple"
              style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}
            >
              View Full Committee
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
