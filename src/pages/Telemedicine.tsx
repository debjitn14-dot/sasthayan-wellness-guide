import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Video, 
  Phone, 
  Calendar, 
  Clock, 
  Star, 
  Heart, 
  Brain, 
  Activity,
  UserCheck,
  Shield,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Telemedicine = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const { toast } = useToast();

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Martinez",
      specialty: "General Wellness",
      rating: 4.9,
      reviews: 234,
      experience: "8 years",
      languages: ["English", "Spanish"],
      availability: "Available today",
      price: 75,
      image: "/api/placeholder/100/100",
      bio: "Specializes in preventive care and wellness optimization. Focuses on holistic health approaches.",
      credentials: ["MD", "Board Certified", "Wellness Specialist"]
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Mental Health",
      rating: 4.8,
      reviews: 189,
      experience: "12 years",
      languages: ["English", "Mandarin"],
      availability: "Available in 2 hours",
      price: 90,
      image: "/api/placeholder/100/100",
      bio: "Expert in stress management, anxiety, and travel-related mental health concerns.",
      credentials: ["MD", "Psychiatrist", "CBT Certified"]
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Sports Medicine",
      rating: 4.7,
      reviews: 156,
      experience: "6 years",
      languages: ["English", "Spanish", "Portuguese"],
      availability: "Available tomorrow",
      price: 85,
      image: "/api/placeholder/100/100",
      bio: "Specializes in fitness-related injuries and performance optimization for active travelers.",
      credentials: ["MD", "Sports Medicine", "Physical Therapy"]
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Travel Medicine",
      rating: 4.9,
      reviews: 278,
      experience: "15 years",
      languages: ["English", "French"],
      availability: "Available today",
      price: 95,
      image: "/api/placeholder/100/100",
      bio: "Expert in travel-related health concerns, vaccinations, and international health protocols.",
      credentials: ["MD", "Travel Medicine", "Infectious Disease"]
    }
  ];

  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Martinez",
      date: "March 20, 2024",
      time: "2:00 PM",
      type: "Video Consultation",
      status: "Confirmed",
      purpose: "Wellness Check-up"
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      date: "March 25, 2024",
      time: "10:30 AM",
      type: "Phone Consultation",
      status: "Pending",
      purpose: "Stress Management"
    }
  ];

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty) {
      case "General Wellness":
        return <Heart className="w-5 h-5 text-primary" />;
      case "Mental Health":
        return <Brain className="w-5 h-5 text-wellness-purple" />;
      case "Sports Medicine":
        return <Activity className="w-5 h-5 text-secondary" />;
      case "Travel Medicine":
        return <UserCheck className="w-5 h-5 text-wellness-teal" />;
      default:
        return <Heart className="w-5 h-5" />;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    if (availability.includes("today")) return "text-health-excellent";
    if (availability.includes("hours")) return "text-health-good";
    return "text-health-fair";
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-health-excellent text-white";
      case "pending":
        return "bg-health-good text-white";
      case "cancelled":
        return "bg-health-poor text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const handleBookConsultation = (doctorId: number, type: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    toast({
      title: "Consultation booked!",
      description: `${type} consultation with ${doctor?.name} has been scheduled.`,
    });
  };

  const handleJoinCall = (appointmentId: number) => {
    toast({
      title: "Joining consultation...",
      description: "You'll be connected to your doctor shortly.",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Telemedicine Consultations</h1>
          <p className="text-muted-foreground">
            Connect with certified healthcare providers from anywhere in the world
          </p>
        </div>

        {/* Medical Disclaimer */}
        <Card className="shadow-card border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-medium text-amber-800">Important Medical Disclaimer</h3>
                <p className="text-sm text-amber-700">
                  This telemedicine service is for non-emergency consultations only. 
                  In case of medical emergencies, please contact local emergency services immediately. 
                  Consultations are not a substitute for in-person medical care when required.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="doctors" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="doctors">Find Doctors</TabsTrigger>
            <TabsTrigger value="appointments">My Appointments</TabsTrigger>
            <TabsTrigger value="history">Consultation History</TabsTrigger>
          </TabsList>

          {/* Find Doctors */}
          <TabsContent value="doctors" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="shadow-card hover:shadow-wellness transition-smooth">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-16 h-16">
                        <AvatarImage src={doctor.image} alt={doctor.name} />
                        <AvatarFallback>
                          {doctor.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <CardTitle className="text-lg">{doctor.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs">
                            {doctor.experience}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          {getSpecialtyIcon(doctor.specialty)}
                          <span className="font-medium text-sm">{doctor.specialty}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-accent fill-current" />
                            <span>{doctor.rating}</span>
                            <span>({doctor.reviews})</span>
                          </div>
                          <span className={getAvailabilityColor(doctor.availability)}>
                            {doctor.availability}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {doctor.bio}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {doctor.credentials.map((credential, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {credential}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Languages:</span>
                      <span>{doctor.languages.join(", ")}</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <p className="text-2xl font-bold">${doctor.price}</p>
                        <p className="text-xs text-muted-foreground">per consultation</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleBookConsultation(doctor.id, "Phone")}
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Phone
                        </Button>
                        <Button
                          size="sm"
                          className="wellness-gradient"
                          onClick={() => handleBookConsultation(doctor.id, "Video")}
                        >
                          <Video className="w-4 h-4 mr-1" />
                          Video
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Appointments */}
          <TabsContent value="appointments" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Upcoming Appointments</span>
                </CardTitle>
                <CardDescription>
                  Your scheduled telemedicine consultations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth">
                      <div className="flex items-center space-x-4">
                        <div className="flex flex-col items-center space-y-1">
                          <Clock className="w-5 h-5 text-muted-foreground" />
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <div>
                          <h3 className="font-medium">{appointment.doctor}</h3>
                          <p className="text-sm text-muted-foreground">
                            {appointment.purpose} • {appointment.type}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.date} at {appointment.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {appointment.status === "Confirmed" && (
                          <Button
                            size="sm"
                            className="wellness-gradient"
                            onClick={() => handleJoinCall(appointment.id)}
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Join Call
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Video Call Placeholder */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Video className="w-5 h-5" />
                  <span>Video Consultation Room</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium mb-2">Ready for your consultation</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your video consultation will appear here when you join
                    </p>
                    <Button variant="outline" disabled>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Camera & Microphone Ready
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Consultation History */}
          <TabsContent value="history" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Consultation History</CardTitle>
                <CardDescription>
                  Your past telemedicine consultations and records
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No consultation history yet</h3>
                  <p className="text-sm text-muted-foreground">
                    Your consultation records will appear here after your first appointment
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Telemedicine;