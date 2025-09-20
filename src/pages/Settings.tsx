import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Download, 
  Trash2, 
  Globe, 
  Moon, 
  Sun,
  Smartphone,
  Mail,
  Heart,
  Lock,
  Key,
  CreditCard,
  HelpCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    wellness: true,
    itinerary: true,
    reminders: true,
    marketing: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    activityVisible: false,
    shareData: true,
    analytics: true
  });

  const { toast } = useToast();

  const handleNotificationChange = (type: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [type]: value }));
    toast({
      title: "Notification settings updated",
      description: `${type} notifications ${value ? 'enabled' : 'disabled'}`,
    });
  };

  const handlePrivacyChange = (type: string, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [type]: value }));
    toast({
      title: "Privacy settings updated",
      description: "Your privacy preferences have been saved.",
    });
  };

  const handleExportData = () => {
    toast({
      title: "Data export started",
      description: "You'll receive an email with your data within 24 hours.",
    });
  };

  const handleDeleteAccount = () => {
    toast({
      title: "Account deletion",
      description: "Please contact support to proceed with account deletion.",
      variant: "destructive"
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 pt-20 md:pt-24">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground">
              Manage your account and app preferences
            </p>
          </div>
        </div>

        <Tabs defaultValue="notifications" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
          </TabsList>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Notification Preferences</span>
                </CardTitle>
                <CardDescription>
                  Choose how you want to be notified about updates and reminders
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Email Notifications */}
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Email Notifications</span>
                  </h3>
                  <div className="space-y-3 pl-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-general">General updates</Label>
                        <p className="text-sm text-muted-foreground">
                          App updates, new features, and important announcements
                        </p>
                      </div>
                      <Switch
                        id="email-general"
                        checked={notifications.email}
                        onCheckedChange={(value) => handleNotificationChange('email', value)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="wellness-tips">Wellness tips</Label>
                        <p className="text-sm text-muted-foreground">
                          Personalized wellness tips and health insights
                        </p>
                      </div>
                      <Switch
                        id="wellness-tips"
                        checked={notifications.wellness}
                        onCheckedChange={(value) => handleNotificationChange('wellness', value)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="itinerary-updates">Itinerary updates</Label>
                        <p className="text-sm text-muted-foreground">
                          Changes to your travel plans and new recommendations
                        </p>
                      </div>
                      <Switch
                        id="itinerary-updates"
                        checked={notifications.itinerary}
                        onCheckedChange={(value) => handleNotificationChange('itinerary', value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Push Notifications */}
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center space-x-2">
                    <Smartphone className="w-4 h-4" />
                    <span>Push Notifications</span>
                  </h3>
                  <div className="space-y-3 pl-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-reminders">Activity reminders</Label>
                        <p className="text-sm text-muted-foreground">
                          Reminders for upcoming wellness activities
                        </p>
                      </div>
                      <Switch
                        id="push-reminders"
                        checked={notifications.reminders}
                        onCheckedChange={(value) => handleNotificationChange('reminders', value)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-general">General push notifications</Label>
                        <p className="text-sm text-muted-foreground">
                          Important updates and time-sensitive information
                        </p>
                      </div>
                      <Switch
                        id="push-general"
                        checked={notifications.push}
                        onCheckedChange={(value) => handleNotificationChange('push', value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Marketing */}
                <div className="space-y-4">
                  <h3 className="font-medium">Marketing Communications</h3>
                  <div className="pl-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="marketing">Promotional emails</Label>
                        <p className="text-sm text-muted-foreground">
                          Special offers, partner promotions, and travel deals
                        </p>
                      </div>
                      <Switch
                        id="marketing"
                        checked={notifications.marketing}
                        onCheckedChange={(value) => handleNotificationChange('marketing', value)}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy */}
          <TabsContent value="privacy" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>Privacy & Data</span>
                </CardTitle>
                <CardDescription>
                  Control how your data is used and shared
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="profile-visible">Public profile</Label>
                      <p className="text-sm text-muted-foreground">
                        Allow other users to see your basic profile information
                      </p>
                    </div>
                    <Switch
                      id="profile-visible"
                      checked={privacy.profileVisible}
                      onCheckedChange={(value) => handlePrivacyChange('profileVisible', value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="activity-visible">Activity sharing</Label>
                      <p className="text-sm text-muted-foreground">
                        Share your wellness achievements with the community
                      </p>
                    </div>
                    <Switch
                      id="activity-visible"
                      checked={privacy.activityVisible}
                      onCheckedChange={(value) => handlePrivacyChange('activityVisible', value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="share-data">Anonymous data sharing</Label>
                      <p className="text-sm text-muted-foreground">
                        Help improve our services with anonymized usage data
                      </p>
                    </div>
                    <Switch
                      id="share-data"
                      checked={privacy.shareData}
                      onCheckedChange={(value) => handlePrivacyChange('shareData', value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="analytics">Analytics cookies</Label>
                      <p className="text-sm text-muted-foreground">
                        Allow analytics cookies to improve your experience
                      </p>
                    </div>
                    <Switch
                      id="analytics"
                      checked={privacy.analytics}
                      onCheckedChange={(value) => handlePrivacyChange('analytics', value)}
                    />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-medium mb-4">Data Management</h3>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={handleExportData}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export my data
                    </Button>
                    <p className="text-sm text-muted-foreground px-4">
                      Download a copy of all your personal data stored in Sasthayan
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account */}
          <TabsContent value="account" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="w-5 h-5" />
                  <span>Account Security</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" placeholder="Enter current password" />
                  </div>
                  <div>
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" placeholder="Enter new password" />
                  </div>
                  <div>
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" placeholder="Confirm new password" />
                  </div>
                  <Button className="wellness-gradient">
                    <Key className="w-4 h-4 mr-2" />
                    Update Password
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Connected Services</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Google Fit</p>
                      <p className="text-sm text-muted-foreground">Syncing health data</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Connected</Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Globe className="w-5 h-5 text-secondary" />
                    <div>
                      <p className="font-medium">Telemedicine Provider</p>
                      <p className="text-sm text-muted-foreground">Not connected</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Connect</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card border-destructive/20">
              <CardHeader>
                <CardTitle className="text-destructive">Danger Zone</CardTitle>
                <CardDescription>
                  Irreversible actions that will permanently affect your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  This action cannot be undone. All your data will be permanently deleted.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support */}
          <TabsContent value="support" className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5" />
                  <span>Help & Support</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                    <h3 className="font-medium">FAQ</h3>
                    <p className="text-sm text-muted-foreground text-left">
                      Find answers to common questions
                    </p>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                    <h3 className="font-medium">Contact Support</h3>
                    <p className="text-sm text-muted-foreground text-left">
                      Get help from our support team
                    </p>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                    <h3 className="font-medium">Community</h3>
                    <p className="text-sm text-muted-foreground text-left">
                      Join our wellness community
                    </p>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
                    <h3 className="font-medium">Feature Request</h3>
                    <p className="text-sm text-muted-foreground text-left">
                      Suggest new features
                    </p>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>App Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version</span>
                  <span>1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span>March 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform</span>
                  <span>Web App</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Settings;