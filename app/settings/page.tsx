"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AlertCircle, Save } from "lucide-react";

export default function SettingsPage() {
  const [teamName, setTeamName] = useState("My Team");
  const [email, setEmail] = useState("ramsuryawanshi911@gmail.com");
  const [displayName, setDisplayName] = useState("Ram Suryawanshi");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-2xl">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and team preferences
          </p>
        </div>

        {/* Team Settings */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Team Information
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Team Name
            </label>
            <Input
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name"
            />
          </div>
        </Card>

        {/* Account Settings */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Account Information
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Display Name
            </label>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <Input value={email} disabled placeholder="Your email" />
            <p className="text-sm text-muted-foreground mt-1">
              Email cannot be changed
            </p>
          </div>
        </Card>

        {/* Channel Settings */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Connected Channels
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h3 className="font-medium text-foreground">SMS & WhatsApp</h3>
                <p className="text-sm text-muted-foreground">
                  Twilio Integration
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-green-600">
                  Connected
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h3 className="font-medium text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">
                  Not yet configured
                </p>
              </div>
              <Button variant="outline" size="sm">
                Configure
              </Button>
            </div>
          </div>
        </Card>

        {/* Alerts */}
        {/* <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-amber-900 dark:text-amber-100">
              Development Mode
            </h3>
            <p className="text-sm text-amber-800 dark:text-amber-200 mt-1">
              You're using mock data. Settings changes won't persist.
            </p>
          </div>
        </div> */}

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving} className="gap-2">
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
