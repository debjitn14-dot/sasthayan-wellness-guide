import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Heart, 
  Activity, 
  Utensils, 
  Settings, 
  Camera, 
  Calendar, 
  MapPin,
  Edit,
  Save,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: "Alex Thompson",
    email: "alex.thompson@email.com",
    age: 28,
    gender: "Female",
    location: "New York City, NY",
    fitnessLevel: "Moderate",
    preferredExercises: ["Yoga", "Running", "Swimming", "Pilates"],
    dietaryRestrictions: ["Vegetarian", "Gluten-Free"],
    mentalHealthGoals: "Stress reduction and mindfulness practice"
  });

  const { toast } = useToast();

  const pastItineraries = [
    { 
      id: 1, 
      destination: "Paris, France", 
      date: "March 2024", 
      activities: 12,
      rating: 4.8
    },
    { 
      id: 2, 
      destination: "Tokyo, Japan", 
      date: "January 2024", 
      activities: 15,
      rating: 5.0
    },
    { 
      id: 3, 
      destination: "Barcelona, Spain", 
      date: "November 2023", 
      activities: 10,
      rating: 4.6
    }
  ];

  const connectedApps = [
    { name: "Google Fit", connected: true, icon: "🏃" },
    { name: "Apple Health", connected: false, icon: "❤️" },
    { name: "Fitbit", connected: true, icon: "⌚" },
    { name: "MyFitnessPal", connected: false, icon: "🍎" }
  ];

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: "Profile updated!",
      description: "Your changes have been saved successfully.",
    });
  };

  const handleConnectApp = (appName: string) => {
    toast({
      title: `Connect to ${appName}`,
      description: "Integration coming soon!",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-bold mb-4 md:mb-0">My Profile</h1>
          <Button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className={isEditing ? "wellness-gradient" : ""}
            variant={isEditing ? "default" : "outline"}
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </>
            )}
          </Button>
        </div>

        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="health">Health & Fitness</TabsTrigger>
            <TabsTrigger value="history">Travel History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="personal" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Personal Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8">
                  {/* Avatar Section */}
                  <div className="flex flex-col items-center space-y-4">
                    <Avatar className="w-32 h-32">
                      <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
                      <AvatarFallback className="text-2xl">
                        {userProfile.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        <Camera className="w-4 h-4 mr-2" />
                        Change Photo
                      </Button>
                    )}
                  </div>

                  {/* Personal Details */}
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={userProfile.name}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={userProfile.email}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          value={userProfile.age}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Input
                          id="gender"
                          value={userProfile.gender}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, gender: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={userProfile.location}
                        onChange={(e) => setUserProfile(prev => ({ ...prev, location: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health & Fitness */}
          <TabsContent value="health" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Fitness Profile</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Fitness Level</Label>
                      <Badge variant="secondary" className="mt-2">
                        {userProfile.fitnessLevel}
                      </Badge>
                    </div>
                    <div>
                      <Label>Preferred Exercises</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {userProfile.preferredExercises.map((exercise, index) => (
                          <Badge key={index} variant="outline">
                            {exercise}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Utensils className="w-5 h-5" />
                    <span>Dietary Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label>Dietary Restrictions</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {userProfile.dietaryRestrictions.map((restriction, index) => (
                          <Badge key={index} variant="outline">
                            {restriction}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>Mental Health & Wellness</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label>Wellness Goals</Label>
                  <p className="mt-2 text-muted-foreground">
                    {userProfile.mentalHealthGoals}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Connected Apps */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Connected Health Apps</CardTitle>
                <CardDescription>
                  Sync your health data for better recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {connectedApps.map((app, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{app.icon}</span>
                        <span className="font-medium">{app.name}</span>
                      </div>
                      <Button
                        variant={app.connected ? "outline" : "default"}
                        size="sm"
                        onClick={() => handleConnectApp(app.name)}
                      >
                        {app.connected ? "Connected" : "Connect"}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Travel History */}
          <TabsContent value="history" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Past Wellness Itineraries</span>
                </CardTitle>
                <CardDescription>
                  Your wellness travel history and experiences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pastItineraries.map((itinerary) => (
                    <div key={itinerary.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-smooth">
                      <div className="flex items-center space-x-4">
                        <MapPin className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <h3 className="font-medium">{itinerary.destination}</h3>
                          <p className="text-sm text-muted-foreground">
                            {itinerary.date} • {itinerary.activities} activities
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant="secondary">
                          ⭐ {itinerary.rating}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Account Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <h3 className="font-medium">Email Notifications</h3>
                    <p className="text-sm text-muted-foreground">
                      Receive updates about your wellness journey
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <h3 className="font-medium">Privacy Settings</h3>
                    <p className="text-sm text-muted-foreground">
                      Control how your data is used
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <h3 className="font-medium">Data Export</h3>
                    <p className="text-sm text-muted-foreground">
                      Download your wellness data
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card border-destructive/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-destructive">
                  <Shield className="w-5 h-5" />
                  <span>Danger Zone</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <h3 className="font-medium">Delete Account</h3>
                    <p className="text-sm text-muted-foreground">
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <Button variant="destructive" size="sm">
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;