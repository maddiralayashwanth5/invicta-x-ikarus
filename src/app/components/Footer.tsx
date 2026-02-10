import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t mt-20" style={{ 
      backgroundColor: '#0E0E12', 
      borderColor: '#7B3FA1' 
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* College Branding */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl" style={{ color: '#F4B01E' }}>
              KG Reddy College of Engineering and Technology
            </h3>
            <p className="text-[#B8B8B8] text-sm">
              KG Reddy College of Engineering and Technology
            </p>
            <p className="text-[#B8B8B8] text-sm">
              Fostering Excellence in Technical and Cultural Events
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: '#7B3FA1' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#B8B8B8] hover:text-white text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#B8B8B8] hover:text-white text-sm">
                  About College
                </Link>
              </li>
              <li>
                <Link to="/ikarus" className="text-[#B8B8B8] hover:text-white text-sm">
                  IKARUS
                </Link>
              </li>
              <li>
                <Link to="/invicta" className="text-[#B8B8B8] hover:text-white text-sm">
                  INVICTA
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: '#7B3FA1' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[#B8B8B8] text-sm">
                <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: '#F4B01E' }} />
                <span>Beside Moinabad Police Station, Chilkur Village, Moinabad Mandal, Hyderabad, Telangana - 501504</span>
              </li>
              <li className="flex items-center gap-2 text-[#B8B8B8] text-sm">
                <Phone size={16} style={{ color: '#F4B01E' }} />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center gap-2 text-[#B8B8B8] text-sm">
                <Mail size={16} style={{ color: '#F4B01E' }} />
                <span>fest@kgrcet.ac.in</span>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-[#B8B8B8] hover:text-white neon-outline-purple p-2 rounded">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-[#B8B8B8] hover:text-white neon-outline-purple p-2 rounded">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#B8B8B8] hover:text-white neon-outline-purple p-2 rounded">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-[#B8B8B8] hover:text-white neon-outline-purple p-2 rounded">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t mt-8 pt-8 text-center" style={{ borderColor: '#7B3FA1' }}>
          <p className="text-[#B8B8B8] text-sm">
            © 2026 KG Reddy College of Engineering and Technology. All rights reserved.
          </p>
          <p className="text-[#B8B8B8] text-xs mt-2">
            IKARUS × INVICTA 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
