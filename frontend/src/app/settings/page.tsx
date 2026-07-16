"use client";

import { useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";

import { Button } from "@/src/components/ui/button";

import { Label } from "@/src/components/ui/label";

import { Switch } from "@/src/components/ui/switch";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

import { Separator } from "@/src/components/ui/separator";

import { toast } from "sonner";



export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] =
    useState(true);

  const [taskNotifications, setTaskNotifications] =
    useState(true);

  const [projectNotifications, setProjectNotifications] =
    useState(true);

  const [theme, setTheme] =
    useState("system");

  const [language, setLanguage] =
    useState("en");

  const [loading, setLoading] =
    useState(false);



  async function handleSaveSettings() {
    try {
      setLoading(true);

      // Backend settings API can be connected later.
      // Example:
      // await settingsService.update({
      //   emailNotifications,
      //   taskNotifications,
      //   projectNotifications,
      //   theme,
      //   language,
      // });

      await new Promise((resolve) =>
        setTimeout(resolve, 800)
      );

      toast.success(
        "Settings saved successfully"
      );
    } catch (error) {
      toast.error(
        "Failed to save settings"
      );
    } finally {
      setLoading(false);
    }
  }



  return (
    <DashboardLayout>

      <div className="space-y-6">

        <div>
          <h1 className="text-3xl font-bold">
            Settings
          </h1>

          <p className="text-muted-foreground">
            Manage your application preferences
          </p>
        </div>



        {/* Notifications */}

        <Card>

          <CardHeader>
            <CardTitle>
              Notifications
            </CardTitle>

            <CardDescription>
              Choose which notifications you want to receive.
            </CardDescription>
          </CardHeader>



          <CardContent className="space-y-6">

            <div className="flex items-center justify-between">

              <div className="space-y-1">
                <Label>
                  Email Notifications
                </Label>

                <p className="text-sm text-muted-foreground">
                  Receive important updates by email.
                </p>
              </div>

              <Switch
                checked={emailNotifications}
                onCheckedChange={(checked) =>
                  setEmailNotifications(!!checked)
                }
              />

            </div>



            <Separator />



            <div className="flex items-center justify-between">

              <div className="space-y-1">
                <Label>
                  Task Notifications
                </Label>

                <p className="text-sm text-muted-foreground">
                  Get notified about task assignments and updates.
                </p>
              </div>

              <Switch
                checked={taskNotifications}
                onCheckedChange={(checked) =>
                  setTaskNotifications(!!checked)
                }
              />

            </div>



            <Separator />



            <div className="flex items-center justify-between">

              <div className="space-y-1">
                <Label>
                  Project Notifications
                </Label>

                <p className="text-sm text-muted-foreground">
                  Receive updates about your projects.
                </p>
              </div>

              <Switch
                checked={projectNotifications}
                onCheckedChange={(checked) =>
                  setProjectNotifications(!!checked)
                }
              />

            </div>

          </CardContent>

        </Card>



        {/* Appearance */}

        <Card>

          <CardHeader>
            <CardTitle>
              Appearance
            </CardTitle>

            <CardDescription>
              Customize how the application looks.
            </CardDescription>
          </CardHeader>



          <CardContent className="space-y-6">

            <div className="space-y-2">

              <Label>
                Theme
              </Label>

              <Select
                value={theme}
                onValueChange={(value) => setTheme(value ?? "system")}
              >

                <SelectTrigger className="w-full max-w-sm">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="light">
                    Light
                  </SelectItem>

                  <SelectItem value="dark">
                    Dark
                  </SelectItem>

                  <SelectItem value="system">
                    System Default
                  </SelectItem>

                </SelectContent>

              </Select>

            </div>



            <div className="space-y-2">

              <Label>
                Language
              </Label>

              <Select
                value={language}
                onValueChange={(value) => setLanguage(value ?? "en")}
              >

                <SelectTrigger className="w-full max-w-sm">
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="en">
                    English
                  </SelectItem>

                </SelectContent>

              </Select>

            </div>

          </CardContent>

        </Card>



        {/* Save Button */}

        <div className="flex justify-end">

          <Button
            onClick={handleSaveSettings}
            disabled={loading}
          >

            {loading
              ? "Saving..."
              : "Save Settings"}

          </Button>

        </div>

      </div>

    </DashboardLayout>
  );
}