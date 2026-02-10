import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/app/components/ui/card';
import { Award, Users, Building2, Target } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen pt-24 py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="block" style={{ color: '#F4B01E' }}>About</span>
            <span className="block" style={{ color: '#7B3FA1' }}>KG Reddy College of Engineering and Technology</span>
          </h1>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Excellence in Engineering Education Since 2008
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card 
              className="h-full border-2"
              style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
            >
              <CardHeader>
                <Building2 size={40} style={{ color: '#F4B01E' }} className="mb-2" />
                <CardTitle style={{ color: '#7B3FA1' }}>Our Legacy</CardTitle>
              </CardHeader>
              <CardContent className="text-[#B8B8B8] space-y-4">
                <p>
                  KG Reddy College of Engineering and Technology was established in 2008 with a vision 
                  to provide quality technical education and foster innovation among young minds.
                </p>
                <p>
                  Located in Hyderabad, Telangana, our institution has grown to become one of the premier 
                  engineering colleges in the region, known for academic excellence and industry partnerships.
                </p>
                <p>
                  With state-of-the-art infrastructure, dedicated faculty, and a commitment to holistic development, 
                  we have produced thousands of successful engineers who are making their mark globally.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card 
              className="h-full border-2"
              style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}
            >
              <CardHeader>
                <Target size={40} style={{ color: '#7B3FA1' }} className="mb-2" />
                <CardTitle style={{ color: '#F4B01E' }}>Our Vision & Mission</CardTitle>
              </CardHeader>
              <CardContent className="text-[#B8B8B8] space-y-4">
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#7B3FA1' }}>Vision</h3>
                  <p>
                    KG Reddy College aims to become an institution internationally recognized for its holistic 
                    engineering education, innovative teaching and learning culture, research and entrepreneurial 
                    ecosystem, and sustainable social impact in the community.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#F4B01E' }}>Mission</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Offering industry-relevant UG and PG programs with an innovative curriculum.</li>
                    <li>Supporting student personal and professional growth to become leaders.</li>
                    <li>Providing an ecosystem that fosters research, development, and partnerships.</li>
                    <li>Contributing to regional development through technology solutions and community engagement.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-4 gap-6 mb-16"
        >
          {[
            { icon: Award, label: '15+', desc: 'Years of Excellence' },
            { icon: Users, label: '5000+', desc: 'Students' },
            { icon: Building2, label: '8', desc: 'Departments' },
            { icon: Award, label: '95%', desc: 'Placement Record' },
          ].map((stat, index) => (
            <Card 
              key={index}
              className="text-center border-2 neon-outline-purple"
              style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
            >
              <CardContent className="p-6">
                <stat.icon size={40} className="mx-auto mb-3" style={{ color: '#F4B01E' }} />
                <h3 className="text-3xl font-bold mb-2" style={{ color: '#7B3FA1' }}>{stat.label}</h3>
                <p className="text-[#B8B8B8]">{stat.desc}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Programs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card 
            className="border-2"
            style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}
          >
            <CardHeader className="text-center">
              <CardTitle className="text-3xl" style={{ color: '#7B3FA1' }}>
                Engineering Programs
              </CardTitle>
              <CardDescription className="text-[#B8B8B8]">
                Comprehensive technical education across multiple disciplines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  'Computer Science & Engineering',
                  'Electronics & Communication Engineering',
                  'Electrical & Electronics Engineering',
                  'Mechanical Engineering',
                  'Civil Engineering',
                  'Information Technology',
                  'Artificial Intelligence & Machine Learning',
                  'Data Science',
                ].map((program, index) => (
                  <div 
                    key={index}
                    className="p-4 rounded-lg border neon-outline-gold"
                    style={{ borderColor: '#7B3FA1' }}
                  >
                    <p className="text-[#B8B8B8]">{program}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* About Fest */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <Card 
            className="border-2"
            style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
          >
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-2">
                <span style={{ color: '#7B3FA1' }}>IKARUS</span>
                <span className="text-white"> × </span>
                <span style={{ color: '#F4B01E' }}>INVICTA</span>
              </CardTitle>
              <CardDescription className="text-[#B8B8B8]">
                Our Annual Technical & Cultural Extravaganza
              </CardDescription>
            </CardHeader>
            <CardContent className="text-[#B8B8B8] space-y-4">
              <p>
                IKARUS × INVICTA is KG Reddy College of Engineering and Technology's flagship annual fest that brings together technical brilliance 
                and cultural creativity under one roof. Started in 2015, the fest has grown exponentially, 
                attracting participants from over 100 colleges across India.
              </p>
              <p>
                IKARUS focuses on technical events, hackathons, and workshops covering cutting-edge technologies 
                like AI, Blockchain, IoT, and Web Development. INVICTA celebrates cultural diversity through 
                music, dance, drama, and art competitions.
              </p>
              <p>
                With over 3000+ participants, 50+ events, celebrity performances, and prize pools worth lakhs, 
                IKARUS × INVICTA has become one of the most anticipated college fests in South India.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
