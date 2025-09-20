import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Heart } from "lucide-react";
import wellnessHero from "@/assets/wellness-hero.jpg";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/auth");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div 
      className="min-h-screen flex items-center justify-center splash-gradient overflow-hidden relative"
      style={{
        backgroundImage: `linear-gradient(45deg, hsl(var(--primary) / 0.9), hsl(var(--wellness-teal) / 0.8), hsl(var(--secondary) / 0.9)), url(${wellnessHero})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="text-center animate-fade-in-scale">
        <div className="relative mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="animate-float">
              <Heart className="w-12 h-12 text-white" fill="currentColor" />
            </div>
            <div className="animate-float" style={{ animationDelay: "0.5s" }}>
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-6xl font-bold text-white mb-2 tracking-wide">
            Sasthayan
          </h1>
          <p className="text-xl text-white/90 font-light">
            Wellness Travel, Reimagined
          </p>
        </div>
        
        <div className="w-16 h-1 bg-white/30 rounded-full mx-auto animate-pulse-wellness"></div>
      </div>
      
      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-20 w-20 h-20 bg-white/10 rounded-full animate-float" style={{ animationDelay: "1s" }}></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white/10 rounded-full animate-float" style={{ animationDelay: "1.5s" }}></div>
    </div>
  );
};

export default Splash;