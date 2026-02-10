import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/committee', label: 'Committee' },
    { to: '/ikarus', label: 'IKARUS' },
    { to: '/invicta', label: 'INVICTA' },
    { to: '/faqs', label: 'FAQs' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Update active index based on current route
  useEffect(() => {
    const index = navLinks.findIndex(link => link.to === location.pathname);
    if (index !== -1) setActiveIndex(index);
  }, [location.pathname]);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      {/* Glassmorphism container */}
      <div 
        className="rounded-2xl border px-4 py-3"
        style={{ 
          background: 'rgba(14, 14, 18, 0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderColor: 'rgba(123, 63, 161, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div className="flex items-center relative">
          {/* College Logo - Left most - Eagle with white circle */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <div 
              className="flex items-center justify-center rounded-full"
              style={{ 
                width: '50px',
                height: '50px',
                background: 'rgba(255, 255, 255, 1)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <img 
                src="/logos/eagle.png" 
                alt="KG Reddy College of Engineering and Technology" 
                style={{ 
                  height: '40px',
                  width: 'auto',
                  opacity: 1
                }}
              />
            </div>
          </Link>

          {/* Desktop Navigation - Center with sliding indicator */}
          <div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
            <div 
              className="relative flex items-center rounded-xl p-1"
              style={{ 
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(123, 63, 161, 0.2)'
              }}
            >
              {navLinks.map((link, index) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative z-10 px-3 py-1.5 text-sm font-medium transition-all whitespace-nowrap rounded-lg ${
                    isActive(link.to)
                      ? 'text-white'
                      : 'text-[#B8B8B8] hover:text-white'
                  }`}
                  style={{
                    background: isActive(link.to) 
                      ? 'linear-gradient(135deg, rgba(123, 63, 161, 0.6), rgba(244, 176, 30, 0.3))'
                      : 'transparent',
                    boxShadow: isActive(link.to) ? '0 0 15px rgba(123, 63, 161, 0.4)' : 'none',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-[#B8B8B8] hover:text-[#F2F2F2]"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation with slide animation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              className="lg:hidden mt-4 pt-4 border-t"
              style={{ borderColor: 'rgba(123, 63, 161, 0.3)' }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className={`block px-4 py-3 rounded-lg text-sm transition-all ${
                        isActive(link.to)
                          ? 'text-white'
                          : 'text-[#B8B8B8] hover:text-white'
                      }`}
                      style={{
                        background: isActive(link.to) 
                          ? 'linear-gradient(135deg, rgba(123, 63, 161, 0.4), rgba(244, 176, 30, 0.2))'
                          : 'transparent',
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
