import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Clock, 
  Star, 
  Heart, 
  Activity, 
  Utensils, 
  Sparkles,
  Plus,
  Map,
  Filter,
  Share,
  Download,
  Calendar
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Itinerary = () => {
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedDay, setSelectedDay] = useState(1);
  const { toast } = useToast();

  const itineraryData = {
    destination: "Barcelona, Spain",
    dates: "March 15-20, 2024",
    totalActivities: 24,
    days: [
      {
        day: 1,
        date: "March 15, 2024",
        activities: [
          {
            id: 1,
            name: "Morning Beach Yoga",
            type: "fitness",
            time: "7:00 AM - 8:30 AM",
            location: "Barceloneta Beach",
            description: "Start your day with sunrise yoga by the Mediterranean Sea",
            rating: 4.8,
            price: "€25",
            tags: ["Beginner-friendly", "Outdoor", "Mindfulness"]
          },
          {
            id: 2,
            name: "Healthy Breakfast Spot",
            type: "dining",
            time: "9:00 AM - 10:30 AM",
            location: "Green Spot Restaurant",
            description: "Organic, locally-sourced breakfast with vegan options",
            rating: 4.6,
            price: "€18",
            tags: ["Vegan-friendly", "Organic", "Local"]
          },
          {
            id: 3,
            name: "Wellness Spa Treatment",
            type: "wellness",
            time: "2:00 PM - 4:00 PM",
            location: "Aire Ancient Baths",
            description: "Traditional thermal baths and relaxation therapy",
            rating: 4.9,
            price: "€65",
            tags: ["Relaxation", "Traditional", "Luxury"]
          },
          {
            id: 4,
            name: "Mindfulness Walking Tour",
            type: "mindfulness",
            time: "5:00 PM - 7:00 PM",
            location: "Park Güell",
            description: "Guided meditation walk through Gaudí's architectural marvel",
            rating: 4.7,
            price: "€30",
            tags: ["Meditation", "Architecture", "Guided"]
          }
        ]
      },
      {
        day: 2,
        date: "March 16, 2024",
        activities: [
          {
            id: 5,
            name: "Pilates by the Sea",
            type: "fitness",
            time: "8:00 AM - 9:00 AM",
            location: "Port Vell Marina",
            description: "Energizing Pilates session with harbor views",
            rating: 4.5,
            price: "€20",
            tags: ["Pilates", "Outdoor", "Harbor view"]
          },
          {
            id: 6,
            name: "Mediterranean Cooking Class",
            type: "dining",
            time: "11:00 AM - 2:00 PM",
            location: "Cook & Taste Barcelona",
            description: "Learn to prepare healthy Mediterranean dishes",
            rating: 4.8,
            price: "€75",
            tags: ["Cooking", "Mediterranean", "Hands-on"]
          },
          {
            id: 7,
            name: "Aromatherapy Massage",
            type: "wellness",
            time: "4:00 PM - 5:30 PM",
            location: "Rituals Urban Spa",
            description: "Stress-relief massage with natural essential oils",
            rating: 4.6,
            price: "€80",
            tags: ["Massage", "Aromatherapy", "Stress-relief"]
          }
        ]
      }
    ]
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "fitness": return <Activity className="w-5 h-5" />;
      case "dining": return <Utensils className="w-5 h-5" />;
      case "wellness": return <Sparkles className="w-5 h-5" />;
      case "mindfulness": return <Heart className="w-5 h-5" />;
      default: return <MapPin className="w-5 h-5" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "fitness": return "text-primary";
      case "dining": return "text-accent-foreground";
      case "wellness": return "text-wellness-purple";
      case "mindfulness": return "text-wellness-teal";
      default: return "text-muted-foreground";
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "fitness": return "bg-primary text-primary-foreground";
      case "dining": return "bg-accent text-accent-foreground";
      case "wellness": return "bg-wellness-purple text-white";
      case "mindfulness": return "bg-wellness-teal text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleAddToItinerary = (activityId: number) => {
    toast({
      title: "Activity added!",
      description: "The activity has been added to your itinerary.",
    });
  };

  const handleShareItinerary = () => {
    toast({
      title: "Itinerary shared!",
      description: "Share link copied to clipboard.",
    });
  };

  const currentDayData = itineraryData.days.find(day => day.day === selectedDay);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Wellness Itinerary</h1>
            <p className="text-muted-foreground">
              {itineraryData.destination} • {itineraryData.dates}
            </p>
          </div>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Button variant="outline" size="sm" onClick={handleShareItinerary}>
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="wellness-gradient">
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold">6</p>
                  <p className="text-sm text-muted-foreground">Days</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <MapPin className="w-8 h-8 text-secondary" />
                <div>
                  <p className="text-2xl font-bold">{itineraryData.totalActivities}</p>
                  <p className="text-sm text-muted-foreground">Activities</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Star className="w-8 h-8 text-accent" />
                <div>
                  <p className="text-2xl font-bold">4.7</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Day Selector */}
          <div className="lg:col-span-1">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Select Day</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {itineraryData.days.map((day) => (
                    <Button
                      key={day.day}
                      variant={selectedDay === day.day ? "default" : "outline"}
                      className={`w-full justify-start ${selectedDay === day.day ? "wellness-gradient" : ""}`}
                      onClick={() => setSelectedDay(day.day)}
                    >
                      <div className="text-left">
                        <p className="font-medium">Day {day.day}</p>
                        <p className="text-xs opacity-80">{day.date}</p>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="shadow-card mt-4">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Map className="w-5 h-5" />
                  <span>Map View</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Interactive map coming soon
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activities List */}
          <div className="lg:col-span-3">
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Day {selectedDay} Activities</CardTitle>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
                <CardDescription>
                  {currentDayData?.date} • {currentDayData?.activities.length} activities planned
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {currentDayData?.activities.map((activity, index) => (
                    <div key={activity.id} className="relative">
                      {/* Timeline connector */}
                      {index < currentDayData.activities.length - 1 && (
                        <div className="absolute left-6 top-16 w-0.5 h-20 bg-border"></div>
                      )}
                      
                      <div className="flex space-x-4">
                        {/* Activity Icon */}
                        <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center ${getActivityColor(activity.type)}`}>
                          {getActivityIcon(activity.type)}
                        </div>

                        {/* Activity Details */}
                        <div className="flex-1">
                          <Card className="shadow-card hover:shadow-wellness transition-smooth">
                            <CardContent className="p-6">
                              <div className="flex flex-col md:flex-row md:items-start md:justify-between space-y-4 md:space-y-0">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <h3 className="text-lg font-semibold">{activity.name}</h3>
                                    <Badge className={`text-xs ${getBadgeColor(activity.type)}`}>
                                      {activity.type}
                                    </Badge>
                                  </div>
                                  
                                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                                    <div className="flex items-center space-x-1">
                                      <Clock className="w-4 h-4" />
                                      <span>{activity.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <MapPin className="w-4 h-4" />
                                      <span>{activity.location}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <Star className="w-4 h-4 text-accent" fill="currentColor" />
                                      <span>{activity.rating}</span>
                                    </div>
                                  </div>
                                  
                                  <p className="text-muted-foreground mb-3">
                                    {activity.description}
                                  </p>
                                  
                                  <div className="flex flex-wrap gap-2">
                                    {activity.tags.map((tag, tagIndex) => (
                                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                                        {tag}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>

                                <div className="flex flex-col items-end space-y-2">
                                  <div className="text-right">
                                    <p className="text-lg font-semibold">{activity.price}</p>
                                    <p className="text-xs text-muted-foreground">per person</p>
                                  </div>
                                  <div className="flex space-x-2">
                                    <Button 
                                      variant="outline" 
                                      size="sm"
                                      onClick={() => handleAddToItinerary(activity.id)}
                                    >
                                      Edit
                                    </Button>
                                    <Button 
                                      size="sm" 
                                      className="wellness-gradient"
                                    >
                                      Book Now
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Itinerary;