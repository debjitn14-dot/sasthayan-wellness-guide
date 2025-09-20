import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Home, 
  User, 
  Calendar, 
  Activity, 
  Settings, 
  Stethoscope,
  LogOut
} from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Dashboard" },
    { path: "/profile", icon: User, label: "Profile" },
    { path: "/itinerary", icon: Calendar, label: "Itinerary" },
    { path: "/activities", icon: Activity, label: "Activities" },
    { path: "/telemedicine", icon: Stethoscope, label: "Telemedicine" },
    { path: "/settings", icon: Settings, label: "Settings" }
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    navigate("/auth");
  };

  // Don't show navigation on auth pages
  if (["/", "/auth", "/onboarding"].includes(location.pathname)) {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/dashboard")}>
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
            <span className="text-xl font-bold">Sasthayan</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.path}
                variant={isActive(item.path) ? "default" : "ghost"}
                size="sm"
                onClick={() => navigate(item.path)}
                className={`flex items-center space-x-2 ${
                  isActive(item.path) ? "wellness-gradient" : ""
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Button>
            ))}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="hidden md:flex">
              Premium
            </Badge>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t shadow-card">
        <div className="grid grid-cols-6 h-16">
          {navItems.map((item) => (
            <Button
              key={item.path}
              variant="ghost"
              size="sm"
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center space-y-1 h-full rounded-none ${
                isActive(item.path) ? "text-primary bg-primary/10" : ""
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;