import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Switch } from '@/app/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { toast } from 'sonner';
import { Download, Upload, ToggleLeft, Edit, Trash2, Plus } from 'lucide-react';

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  // Mock data
  const [registrations] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', event: 'Hackathon', status: 'Pending' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', event: 'Solo Dance', status: 'Approved' },
  ]);

  const [eventStatus, setEventStatus] = useState({
    ikarusOpen: true,
    invictaOpen: true,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      setIsAuthenticated(true);
      toast.success('Login successful!');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const exportToCSV = () => {
    toast.success('Registrations exported to CSV');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md px-4"
        >
          <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl" style={{ color: '#F4B01E' }}>Admin Login</CardTitle>
              <CardDescription className="text-[#B8B8B8]">Enter your credentials to access the dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="username" className="text-[#B8B8B8]">Username</Label>
                  <Input
                    id="username"
                    required
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                    placeholder="admin"
                  />
                </div>
                <div>
                  <Label htmlFor="password" className="text-[#B8B8B8]">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="bg-[#14141A] border-purple-900 text-[#F2F2F2]"
                    placeholder="••••••"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full neon-outline-gold"
                  style={{ backgroundColor: '#F4B01E', color: '#000000' }}
                >
                  Login
                </Button>
                <p className="text-xs text-[#B8B8B8] text-center mt-4">
                  Demo credentials: admin / admin123
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-bold">
              <span style={{ color: '#7B3FA1' }}>Admin </span>
              <span style={{ color: '#F4B01E' }}>Dashboard</span>
            </h1>
            <Button
              onClick={() => setIsAuthenticated(false)}
              variant="outline"
              className="neon-outline-purple"
              style={{ borderColor: '#7B3FA1', color: '#7B3FA1' }}
            >
              Logout
            </Button>
          </div>
        </motion.div>

        <Tabs defaultValue="registrations" className="space-y-6">
          <TabsList className="bg-[#0E0E12] border-2" style={{ borderColor: '#7B3FA1' }}>
            <TabsTrigger value="registrations">Registrations</TabsTrigger>
            <TabsTrigger value="events">Manage Events</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
          </TabsList>

          {/* Registrations Tab */}
          <TabsContent value="registrations">
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle style={{ color: '#F4B01E' }}>Registrations</CardTitle>
                  <Button onClick={exportToCSV} className="neon-outline-gold" style={{ backgroundColor: '#F4B01E', color: '#000000' }}>
                    <Download className="mr-2" size={16} />
                    Export CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-[#B8B8B8]">ID</TableHead>
                        <TableHead className="text-[#B8B8B8]">Name</TableHead>
                        <TableHead className="text-[#B8B8B8]">Email</TableHead>
                        <TableHead className="text-[#B8B8B8]">Event</TableHead>
                        <TableHead className="text-[#B8B8B8]">Status</TableHead>
                        <TableHead className="text-[#B8B8B8]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {registrations.map((reg) => (
                        <TableRow key={reg.id}>
                          <TableCell className="text-[#B8B8B8]">{reg.id}</TableCell>
                          <TableCell className="text-[#B8B8B8]">{reg.name}</TableCell>
                          <TableCell className="text-[#B8B8B8]">{reg.email}</TableCell>
                          <TableCell className="text-[#B8B8B8]">{reg.event}</TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded text-xs ${reg.status === 'Approved' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
                              {reg.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost" className="text-blue-400">
                                <Edit size={16} />
                              </Button>
                              <Button size="sm" variant="ghost" className="text-red-400">
                                <Trash2 size={16} />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
              <CardHeader>
                <CardTitle style={{ color: '#7B3FA1' }}>Manage Events</CardTitle>
                <CardDescription className="text-[#B8B8B8]">Open or close registrations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded border" style={{ borderColor: '#7B3FA1' }}>
                  <div>
                    <h3 className="text-lg font-semibold text-[#B8B8B8]">IKARUS Registration</h3>
                    <p className="text-sm text-[#B8B8B8]">Technical events registration</p>
                  </div>
                  <Switch
                    checked={eventStatus.ikarusOpen}
                    onCheckedChange={(checked) => {
                      setEventStatus({ ...eventStatus, ikarusOpen: checked });
                      toast.success(`IKARUS registration ${checked ? 'opened' : 'closed'}`);
                    }}
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded border" style={{ borderColor: '#F4B01E' }}>
                  <div>
                    <h3 className="text-lg font-semibold text-[#B8B8B8]">INVICTA Registration</h3>
                    <p className="text-sm text-[#B8B8B8]">Cultural events registration</p>
                  </div>
                  <Switch
                    checked={eventStatus.invictaOpen}
                    onCheckedChange={(checked) => {
                      setEventStatus({ ...eventStatus, invictaOpen: checked });
                      toast.success(`INVICTA registration ${checked ? 'opened' : 'closed'}`);
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
              <CardHeader>
                <CardTitle style={{ color: '#F4B01E' }}>Manage Announcements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-[#B8B8B8]">Announcement Title</Label>
                  <Input className="bg-[#14141A] border-purple-900 text-[#F2F2F2]" placeholder="Enter title" />
                </div>
                <div>
                  <Label className="text-[#B8B8B8]">Message</Label>
                  <Textarea className="bg-[#14141A] border-purple-900 text-[#F2F2F2]" rows={4} placeholder="Enter message" />
                </div>
                <Button className="neon-outline-gold" style={{ backgroundColor: '#F4B01E', color: '#000000' }}>
                  <Plus className="mr-2" size={16} />
                  Post Announcement
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#F4B01E' }}>
              <CardHeader>
                <CardTitle style={{ color: '#7B3FA1' }}>Upload Gallery Images</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed rounded-lg p-12 text-center" style={{ borderColor: '#7B3FA1' }}>
                  <Upload size={48} className="mx-auto mb-4" style={{ color: '#F4B01E' }} />
                  <p className="text-[#B8B8B8] mb-4">Drag and drop images or click to browse</p>
                  <Button className="neon-outline-purple" style={{ backgroundColor: '#7B3FA1', color: '#ffffff' }}>
                    Select Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content">
            <Card className="border-2" style={{ backgroundColor: '#0E0E12', borderColor: '#7B3FA1' }}>
              <CardHeader>
                <CardTitle style={{ color: '#F4B01E' }}>Edit Content</CardTitle>
                <CardDescription className="text-[#B8B8B8]">Update website content</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-[#B8B8B8]">Page</Label>
                  <select className="w-full p-2 rounded bg-[#14141A] border text-[#F2F2F2]" style={{ borderColor: '#7B3FA1' }}>
                    <option>Home Page</option>
                    <option>About Page</option>
                    <option>IKARUS Page</option>
                    <option>INVICTA Page</option>
                  </select>
                </div>
                <div>
                  <Label className="text-[#B8B8B8]">Content</Label>
                  <Textarea className="bg-[#14141A] border-purple-900 text-[#F2F2F2]" rows={10} />
                </div>
                <Button className="neon-outline-gold" style={{ backgroundColor: '#F4B01E', color: '#000000' }}>
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
