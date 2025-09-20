import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Activity, 
  Utensils, 
  Sparkles, 
  Users, 
  TrendingUp,
  Plus,
  Settings,
  User
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [userName] = useState("Alex"); // This would come from user data

  const healthMetrics = [
    { label: "Steps Today", value: "8,432", target: "10,000", percentage: 84, color: "health-good" },
    { label: "Heart Rate", value: "72 BPM", target: "Resting", percentage: 85, color: "health-excellent" },
    { label: "Sleep Quality", value: "7.2hrs", target: "8hrs", percentage: 90, color: "health-excellent" },
    { label: "Stress Level", value: "Low", target: "Optimal", percentage: 95, color: "health-excellent" }
  ];

  const todayItinerary = [
    { time: "8:00 AM", activity: "Morning Yoga", type: "fitness", location: "Central Park" },
    { time: "12:30 PM", activity: "Healthy Lunch", type: "dining", location: "Green Garden Café" },
    { time: "3:00 PM", activity: "Spa Treatment", type: "wellness", location: "Zen Wellness Center" },
    { time: "6:00 PM", activity: "Meditation Class", type: "mindfulness", location: "Mindful Studio" }
  ];

  const quickActions = [
    { label: "Generate New Itinerary", icon: Plus, action: () => navigate("/itinerary") },
    { label: "Book Activity", icon: Calendar, action: () => navigate("/activities") },
    { label: "View Profile", icon: User, action: () => navigate("/profile") },
    { label: "Settings", icon: Settings, action: () => navigate("/settings") }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "fitness": return <Activity className="w-4 h-4" />;
      case "dining": return <Utensils className="w-4 h-4" />;
      case "wellness": return <Sparkles className="w-4 h-4" />;
      case "mindfulness": return <Heart className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getActivityBadgeColor = (type: string) => {
    switch (type) {
      case "fitness": return "bg-primary text-primary-foreground";
      case "dining": return "bg-accent text-accent-foreground";
      case "wellness": return "bg-wellness-purple text-white";
      case "mindfulness": return "bg-wellness-teal text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Good morning, {userName}! 👋
            </h1>
            <p className="text-muted-foreground">
              Ready for another day of wellness and discovery?
            </p>
          </div>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>New York City</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>Today</span>
            </Badge>
          </div>
        </div>

        {/* Health Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {healthMetrics.map((metric, index) => (
            <Card key={index} className="shadow-card transition-smooth hover:shadow-wellness hover:scale-105 animate-slide-up group" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader className="pb-2">
                <CardDescription className="text-xs font-medium">
                  {metric.label}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold">{metric.value}</span>
                  <TrendingUp className="w-4 h-4 text-muted-foreground group-hover:animate-float" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Target: {metric.target}</span>
                    <span>{metric.percentage}%</span>
                  </div>
                  <Progress value={metric.percentage} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Itinerary */}
          <div className="lg:col-span-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Today's Wellness Journey</span>
                </CardTitle>
                <CardDescription>
                  Your personalized itinerary for optimal wellness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayItinerary.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/50 transition-smooth hover:bg-muted">
                      <div className="text-sm font-medium text-muted-foreground w-20">
                        {item.time}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {getActivityIcon(item.type)}
                          <span className="font-medium">{item.activity}</span>
                          <Badge 
                            className={`text-xs ${getActivityBadgeColor(item.type)}`}
                          >
                            {item.type}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="wellness"
                  className="w-full mt-4"
                  onClick={() => navigate("/itinerary")}
                >
                  View Full Itinerary
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 transition-smooth hover:shadow-card"
                      onClick={action.action}
                    >
                      <action.icon className="w-5 h-5" />
                      <span className="text-xs text-center">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Wellness Insights */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>Wellness Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <p className="text-sm font-medium text-primary">
                      Great job on your morning yoga! 🧘‍♀️
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      You're on track for your weekly fitness goals.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/10">
                    <p className="text-sm font-medium text-accent-foreground">
                      Stay hydrated! 💧
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      You've had 4 glasses today. Aim for 8!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Community */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Wellness Community</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                      S
                    </div>
                    <div>
                      <p className="font-medium">Sarah completed a 5K run</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-white text-xs">
                      M
                    </div>
                    <div>
                      <p className="font-medium">Mike shared a healthy recipe</p>
                      <p className="text-xs text-muted-foreground">4 hours ago</p>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Join Community
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;