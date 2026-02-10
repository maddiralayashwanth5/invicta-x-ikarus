import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent } from '@/app/components/ui/card';
import { Mail, Linkedin } from 'lucide-react';

const committeeMembers = {
  faculty: [
    { name: 'Mr. M. Ratna Chary', role: 'Faculty Coordinator', dept: 'Head-DSA NSS-PO', email: 'ratna.chary@kgrcet.ac.in' },
  ],
  students: [
    { name: 'Arjun Reddy', role: 'Overall Coordinator', year: 'Final Year CSE', email: 'arjun@student.kgrcet.ac.in' },
    { name: 'Sneha Patel', role: 'Technical Head - IKARUS', year: 'Final Year IT', email: 'sneha@student.kgrcet.ac.in' },
    { name: 'Rohan Kumar', role: 'Cultural Head - INVICTA', year: 'Final Year ECE', email: 'rohan@student.kgrcet.ac.in' },
    { name: 'Ananya Singh', role: 'Marketing Head', year: 'Third Year CSE', email: 'ananya@student.kgrcet.ac.in' },
    { name: 'Vikram Mehta', role: 'Sponsorship Head', year: 'Final Year ME', email: 'vikram@student.kgrcet.ac.in' },
    { name: 'Priya Desai', role: 'Public Relations', year: 'Third Year IT', email: 'priya.d@student.kgrcet.ac.in' },
  ],
};

export function CommitteePage() {
  return (
    <div className="min-h-screen pt-24 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span style={{ color: '#7B3FA1' }}>Organizing </span>
            <span style={{ color: '#F4B01E' }}>Committee</span>
          </h1>
          <p className="text-xl text-[#B8B8B8] max-w-3xl mx-auto">
            Meet the dedicated team behind IKARUS × INVICTA 2026
          </p>
        </motion.div>

        {/* Faculty Coordinators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#7B3FA1' }}>
            Faculty Coordinator
          </h2>
          <div className="flex justify-center">
            {committeeMembers.faculty.map((member, index) => (
              <Card 
                key={index}
                className="border-2 neon-outline-purple max-w-md w-full"
                style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}
              >
                <CardHeader>
                  <CardTitle style={{ color: '#F4B01E' }}>{member.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#B8B8B8] mb-2">{member.role}</p>
                  <p className="text-[#B8B8B8] text-sm">{member.dept}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Student Committee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#F4B01E' }}>
            Student Committee
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {committeeMembers.students.map((member, index) => (
              <Card 
                key={index}
                className="border-2 neon-outline-gold"
                style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}
              >
                <CardHeader>
                  <CardTitle style={{ color: '#7B3FA1' }}>{member.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[#B8B8B8] mb-2">{member.role}</p>
                  <p className="text-[#B8B8B8] text-sm">{member.year}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
