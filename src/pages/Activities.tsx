import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign,
  Heart,
  Activity,
  Utensils,
  Sparkles,
  Plus,
  Eye
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Activities = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const { toast } = useToast();

  const categories = [
    { id: "all", name: "All Activities", icon: Plus },
    { id: "fitness", name: "Fitness", icon: Activity },
    { id: "dining", name: "Dining", icon: Utensils },
    { id: "wellness", name: "Wellness", icon: Sparkles },
    { id: "mindfulness", name: "Mindfulness", icon: Heart }
  ];

  const activities = [
    {
      id: 1,
      name: "Sunrise Beach Yoga",
      category: "fitness",
      location: "Santa Monica Beach, LA",
      rating: 4.8,
      reviews: 234,
      price: 25,
      duration: "90 minutes",
      image: "/api/placeholder/300/200",
      description: "Start your day with energizing yoga as the sun rises over the Pacific Ocean. Perfect for all skill levels.",
      tags: ["Beginner-friendly", "Outdoor", "Sunrise", "Beach"],
      instructor: "Maya Chen",
      difficulty: "Beginner",
      capacity: 15
    },
    {
      id: 2,
      name: "Farm-to-Table Cooking Class",
      category: "dining",
      location: "Napa Valley, CA",
      rating: 4.9,
      reviews: 189,
      price: 95,
      duration: "3 hours",
      image: "/api/placeholder/300/200",
      description: "Learn to prepare gourmet meals using fresh, local ingredients from organic farms.",
      tags: ["Organic", "Local", "Hands-on", "Farm-fresh"],
      chef: "Robert Martinez",
      difficulty: "Intermediate",
      capacity: 12
    },
    {
      id: 3,
      name: "Himalayan Salt Stone Massage",
      category: "wellness",
      location: "Zen Spa, Sedona",
      rating: 4.7,
      reviews: 156,
      price: 120,
      duration: "75 minutes",
      image: "/api/placeholder/300/200",
      description: "Therapeutic massage using warm Himalayan salt stones to reduce stress and muscle tension.",
      tags: ["Relaxation", "Therapeutic", "Luxury", "Detox"],
      therapist: "Sarah Williams",
      difficulty: "All levels",
      capacity: 1
    },
    {
      id: 4,
      name: "Forest Bathing Meditation",
      category: "mindfulness",
      location: "Muir Woods, CA",
      rating: 4.6,
      reviews: 97,
      price: 40,
      duration: "2 hours",
      image: "/api/placeholder/300/200",
      description: "Immersive meditation experience among ancient redwoods, practicing Japanese shinrin-yoku techniques.",
      tags: ["Nature", "Meditation", "Forest", "Japanese"],
      guide: "Kenji Nakamura",
      difficulty: "All levels",
      capacity: 20
    },
    {
      id: 5,
      name: "High-Intensity Interval Training",
      category: "fitness",
      location: "Venice Beach Gym, LA",
      rating: 4.5,
      reviews: 312,
      price: 35,
      duration: "45 minutes",
      image: "/api/placeholder/300/200",
      description: "Intense full-body workout designed to burn calories and build strength efficiently.",
      tags: ["High-intensity", "Strength", "Cardio", "Indoor"],
      trainer: "Marcus Johnson",
      difficulty: "Advanced",
      capacity: 25
    },
    {
      id: 6,
      name: "Vegan Sushi Making Workshop",
      category: "dining",
      location: "Plant Power Kitchen, SF",
      rating: 4.8,
      reviews: 143,
      price: 65,
      duration: "2.5 hours",
      image: "/api/placeholder/300/200",
      description: "Master the art of creating beautiful, delicious vegan sushi using creative plant-based ingredients.",
      tags: ["Vegan", "Japanese", "Creative", "Plant-based"],
      chef: "Yuki Tanaka",
      difficulty: "Beginner",
      capacity: 16
    }
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || activity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getActivityIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.id === category);
    if (categoryData) {
      const Icon = categoryData.icon;
      return <Icon className="w-5 h-5" />;
    }
    return <Plus className="w-5 h-5" />;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "fitness": return "text-primary";
      case "dining": return "text-accent-foreground";
      case "wellness": return "text-wellness-purple";
      case "mindfulness": return "text-wellness-teal";
      default: return "text-muted-foreground";
    }
  };

  const getBadgeColor = (category: string) => {
    switch (category) {
      case "fitness": return "bg-primary text-primary-foreground";
      case "dining": return "bg-accent text-accent-foreground";
      case "wellness": return "bg-wellness-purple text-white";
      case "mindfulness": return "bg-wellness-teal text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner": return "text-health-excellent";
      case "intermediate": return "text-health-good";
      case "advanced": return "text-health-fair";
      default: return "text-muted-foreground";
    }
  };

  const handleBookActivity = (activityId: number) => {
    const activity = activities.find(a => a.id === activityId);
    toast({
      title: "Booking requested!",
      description: `We'll send you booking details for "${activity?.name}" shortly.`,
    });
  };

  const handleAddToItinerary = (activityId: number) => {
    const activity = activities.find(a => a.id === activityId);
    toast({
      title: "Added to itinerary!",
      description: `"${activity?.name}" has been added to your wellness itinerary.`,
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2">Wellness Activities</h1>
            <p className="text-muted-foreground">
              Discover activities tailored to your wellness goals
            </p>
          </div>
          <Badge variant="secondary" className="mt-4 md:mt-0">
            {filteredActivities.length} activities found
          </Badge>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities, locations, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </Button>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid w-full grid-cols-5">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="flex items-center space-x-2">
                <category.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Activities Grid */}
          <div className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredActivities.map((activity, index) => (
                <Card key={activity.id} className="shadow-card hover:shadow-wellness hover:scale-105 transition-all duration-300 group animate-scale-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-wellness-purple/20 to-wellness-teal/20 rounded-t-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className={`mx-auto mb-2 ${getCategoryColor(activity.category)} group-hover:animate-float`}>
                          {getActivityIcon(activity.category)}
                        </div>
                        <p className="text-sm text-muted-foreground">Activity Image</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFavorites(prev => 
                          prev.includes(activity.id) 
                            ? prev.filter(fav => fav !== activity.id)
                            : [...prev, activity.id]
                        );
                      }}
                    >
                      <Heart 
                        className={`w-4 h-4 ${favorites.includes(activity.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
                      />
                    </Button>
                    <Badge 
                      className={`absolute top-3 right-3 ${getBadgeColor(activity.category)}`}
                    >
                      {activity.category}
                    </Badge>
                  </div>

                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                        {activity.name}
                      </CardTitle>
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="w-4 h-4 text-accent fill-current" />
                        <span className="font-medium">{activity.rating}</span>
                        <span className="text-muted-foreground">({activity.reviews})</span>
                      </div>
                    </div>
                    <CardDescription className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{activity.location}</span>
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {activity.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{activity.duration}</span>
                      </div>
                      <div className={`font-medium ${getDifficultyColor(activity.difficulty)}`}>
                        {activity.difficulty}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {activity.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {activity.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{activity.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="text-lg font-bold">${activity.price}</span>
                        <span className="text-sm text-muted-foreground">per person</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAddToItinerary(activity.id)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          className="wellness-gradient"
                          onClick={() => handleBookActivity(activity.id)}
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredActivities.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No activities found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or browse all categories
                </p>
              </div>
            )}
          </div>
        </Tabs>
      </div>
    </div>
  );
};

export default Activities;