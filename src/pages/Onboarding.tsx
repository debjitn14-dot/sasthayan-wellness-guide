import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, User, Activity, Utensils, Heart, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    timezone: "",
    fitnessLevel: "",
    preferredExercises: [] as string[],
    dietaryRestrictions: [] as string[],
    allergies: "",
    medicalConditions: "",
    medications: "",
    mentalHealthGoals: "",
    consent: false
  });
  
  const navigate = useNavigate();
  const { toast } = useToast();
  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const exerciseOptions = [
    "Walking", "Running", "Swimming", "Yoga", "Pilates", "Weight Training", 
    "Cycling", "Dancing", "Martial Arts", "Rock Climbing", "Tennis", "Golf"
  ];

  const dietaryOptions = [
    "Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo", 
    "Low-Carb", "Mediterranean", "Halal", "Kosher", "Nut-Free", "None"
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    toast({
      title: "Profile completed!",
      description: "Your wellness profile has been set up successfully.",
    });
    navigate("/dashboard");
  };

  const updateExercises = (exercise: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        preferredExercises: [...prev.preferredExercises, exercise]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        preferredExercises: prev.preferredExercises.filter(e => e !== exercise)
      }));
    }
  };

  const updateDietaryRestrictions = (restriction: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        dietaryRestrictions: [...prev.dietaryRestrictions, restriction]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        dietaryRestrictions: prev.dietaryRestrictions.filter(r => r !== restriction)
      }));
    }
  };

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <User className="w-5 h-5" />;
      case 2: return <Activity className="w-5 h-5" />;
      case 3: return <Utensils className="w-5 h-5" />;
      case 4: return <Heart className="w-5 h-5" />;
      case 5: return <CheckCircle className="w-5 h-5" />;
      default: return null;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Basic Information</h2>
              <p className="text-muted-foreground">Tell us a bit about yourself</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                  placeholder="Your age"
                />
              </div>

              <div>
                <Label>Gender</Label>
                <RadioGroup 
                  value={formData.gender} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other" />
                    <Label htmlFor="other">Other</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" />
                    <Label htmlFor="prefer-not-to-say">Prefer not to say</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Input
                  id="timezone"
                  value={formData.timezone}
                  onChange={(e) => setFormData(prev => ({ ...prev, timezone: e.target.value }))}
                  placeholder="e.g. EST, PST, GMT+5:30"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Fitness Profile</h2>
              <p className="text-muted-foreground">Help us understand your activity level</p>
            </div>
            
            <div>
              <Label>Fitness Level</Label>
              <RadioGroup 
                value={formData.fitnessLevel} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, fitnessLevel: value }))}
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="beginner" id="beginner" />
                  <Label htmlFor="beginner">Beginner - Just starting out</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate">Moderate - Regular light exercise</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="advanced" id="advanced" />
                  <Label htmlFor="advanced">Advanced - Intense regular training</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label>Preferred Exercises (select all that apply)</Label>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {exerciseOptions.map((exercise) => (
                  <div key={exercise} className="flex items-center space-x-2">
                    <Checkbox
                      id={exercise}
                      checked={formData.preferredExercises.includes(exercise)}
                      onCheckedChange={(checked) => updateExercises(exercise, checked as boolean)}
                    />
                    <Label htmlFor={exercise} className="text-sm">{exercise}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Dietary Preferences</h2>
              <p className="text-muted-foreground">Tell us about your nutrition needs</p>
            </div>
            
            <div>
              <Label>Dietary Restrictions (select all that apply)</Label>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {dietaryOptions.map((diet) => (
                  <div key={diet} className="flex items-center space-x-2">
                    <Checkbox
                      id={diet}
                      checked={formData.dietaryRestrictions.includes(diet)}
                      onCheckedChange={(checked) => updateDietaryRestrictions(diet, checked as boolean)}
                    />
                    <Label htmlFor={diet} className="text-sm">{diet}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="allergies">Food Allergies (optional)</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => setFormData(prev => ({ ...prev, allergies: e.target.value }))}
                placeholder="List any food allergies or severe intolerances"
                className="mt-2"
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Health & Wellness</h2>
              <p className="text-muted-foreground">Help us personalize your experience safely</p>
            </div>
            
            <div>
              <Label htmlFor="medical-conditions">Medical Conditions (optional)</Label>
              <Textarea
                id="medical-conditions"
                value={formData.medicalConditions}
                onChange={(e) => setFormData(prev => ({ ...prev, medicalConditions: e.target.value }))}
                placeholder="Any medical conditions we should be aware of when suggesting activities"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="medications">Current Medications (optional)</Label>
              <Textarea
                id="medications"
                value={formData.medications}
                onChange={(e) => setFormData(prev => ({ ...prev, medications: e.target.value }))}
                placeholder="List medications that might affect exercise or diet recommendations"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="mental-health">Mental Health & Wellness Goals</Label>
              <Textarea
                id="mental-health"
                value={formData.mentalHealthGoals}
                onChange={(e) => setFormData(prev => ({ ...prev, mentalHealthGoals: e.target.value }))}
                placeholder="What are your stress management and mental wellness goals?"
                className="mt-2"
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Privacy & Consent</h2>
              <p className="text-muted-foreground">Review and accept our terms</p>
            </div>
            
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Data Usage Agreement</h3>
              <p className="text-sm text-muted-foreground mb-4">
                By continuing, you agree that Sasthayan may use your health and wellness data to:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                <li>• Generate personalized travel and wellness recommendations</li>
                <li>• Connect you with appropriate healthcare providers when needed</li>
                <li>• Improve our services through anonymized data analysis</li>
                <li>• Send you relevant wellness tips and travel suggestions</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Your data is encrypted and never shared with third parties without your explicit consent.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, consent: checked as boolean }))}
              />
              <Label htmlFor="consent" className="text-sm">
                I agree to the data usage terms and privacy policy
              </Label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 calm-gradient">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Wellness Profile Setup</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="w-full" />
        </div>

        <Card className="shadow-wellness border-0">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {getStepIcon(currentStep)}
              <span>Step {currentStep}</span>
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            {renderStep()}
            
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center space-x-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={currentStep === 5 && !formData.consent}
                variant="wellness"
                className="flex items-center space-x-2"
              >
                <span>{currentStep === totalSteps ? "Complete" : "Next"}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;