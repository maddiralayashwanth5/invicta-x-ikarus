import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen pt-24 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span style={{ color: '#7B3FA1' }}>Contact </span>
            <span style={{ color: '#F4B01E' }}>Us</span>
          </h1>
          <p className="text-xl text-[#B8B8B8]">We'd love to hear from you</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
              <CardHeader>
                <CardTitle style={{ color: '#F4B01E' }}>Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-[#B8B8B8]">Your Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-[#B8B8B8]">Your Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="text-[#B8B8B8]">Subject *</Label>
                    <Input
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-[#B8B8B8]">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                      rows={6}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full neon-outline-gold"
                    style={{ backgroundColor: '#F4B01E', color: '#000000' }}
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
              <CardHeader>
                <CardTitle style={{ color: '#7B3FA1' }}>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={24} style={{ color: '#F4B01E' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#B8B8B8] mb-1">Address</h3>
                    <p className="text-[#B8B8B8]">
                      KG Reddy College of Engineering and Technology<br />
                      Beside Moinabad Police Station<br />
                      Chilkur Village, Moinabad Mandal<br />
                      Hyderabad, Telangana - 501504<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={24} style={{ color: '#F4B01E' }} className="mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[#B8B8B8] mb-1">Phone</h3>
                    <p className="text-[#B8B8B8]">+91 1234567890</p>
                    <p className="text-[#B8B8B8]">+91 0987654321</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
              <CardHeader>
                <CardTitle style={{ color: '#F4B01E' }}>Follow Us</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg flex items-center justify-center border-2 neon-outline-purple"
                    style={{ borderColor: '#7B3FA1' }}
                  >
                    <Facebook size={24} style={{ color: '#F4B01E' }} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg flex items-center justify-center border-2 neon-outline-purple"
                    style={{ borderColor: '#7B3FA1' }}
                  >
                    <Twitter size={24} style={{ color: '#F4B01E' }} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg flex items-center justify-center border-2 neon-outline-purple"
                    style={{ borderColor: '#7B3FA1' }}
                  >
                    <Instagram size={24} style={{ color: '#F4B01E' }} />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg flex items-center justify-center border-2 neon-outline-purple"
                    style={{ borderColor: '#7B3FA1' }}
                  >
                    <Linkedin size={24} style={{ color: '#F4B01E' }} />
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
              <CardHeader>
                <CardTitle style={{ color: '#7B3FA1' }}>Office Hours</CardTitle>
              </CardHeader>
              <CardContent className="text-[#B8B8B8]">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 2:00 PM</p>
                <p>Sunday: Closed</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
