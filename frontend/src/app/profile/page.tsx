"use client";

import { useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/src/components/ui/card";

import { Input } from "@/src/components/ui/input";

import { Button } from "@/src/components/ui/button";

import { Label } from "@/src/components/ui/label";

import { Separator } from "@/src/components/ui/separator";

import { Badge } from "@/src/components/ui/badge";

import { toast } from "sonner";



export default function ProfilePage() {

  const [loading, setLoading] =
    useState(false);


  const [passwordLoading, setPasswordLoading] =
    useState(false);



  const [name, setName] =
    useState("System Administrator");


  const [email] =
    useState("admin@company.com");


  const [currentPassword, setCurrentPassword] =
    useState("");


  const [newPassword, setNewPassword] =
    useState("");


  const [confirmPassword, setConfirmPassword] =
    useState("");



  async function handleUpdateProfile(
    event: React.FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    if (!name.trim()) {

      toast.error(
        "Name is required"
      );

      return;

    }



    try {

      setLoading(true);


      // Backend API will be connected later
      // await authService.updateProfile({ name });


      await new Promise(
        (resolve) =>
          setTimeout(resolve, 800)
      );


      toast.success(
        "Profile updated successfully"
      );


    } catch (error) {

      toast.error(
        "Failed to update profile"
      );


    } finally {

      setLoading(false);

    }

  }



  async function handleChangePassword(
    event: React.FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();



    if (!currentPassword) {

      toast.error(
        "Enter your current password"
      );

      return;

    }



    if (newPassword.length < 6) {

      toast.error(
        "New password must be at least 6 characters"
      );

      return;

    }



    if (
      newPassword !== confirmPassword
    ) {

      toast.error(
        "Passwords do not match"
      );

      return;

    }



    try {

      setPasswordLoading(true);


      // Backend API will be connected later
      // await authService.changePassword(...);


      await new Promise(
        (resolve) =>
          setTimeout(resolve, 800)
      );


      toast.success(
        "Password changed successfully"
      );


      setCurrentPassword("");

      setNewPassword("");

      setConfirmPassword("");


    } catch (error) {

      toast.error(
        "Failed to change password"
      );


    } finally {

      setPasswordLoading(false);

    }

  }



  return (

    <DashboardLayout>


      <div className="space-y-6">


        <div>

          <h1 className="text-3xl font-bold">
            Profile
          </h1>

          <p className="text-muted-foreground">
            Manage your personal information
          </p>

        </div>



        <div className="grid gap-6 lg:grid-cols-3">


          {/* User Information */}

          <Card>

            <CardHeader>

              <CardTitle>
                User Information
              </CardTitle>

              <CardDescription>
                Your account details
              </CardDescription>

            </CardHeader>


            <CardContent className="space-y-6">


              <div className="flex items-center gap-4">


                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-xl font-bold text-white">

                  SA

                </div>


                <div>

                  <h2 className="font-semibold">
                    {name}
                  </h2>

                  <p className="text-sm text-muted-foreground">
                    {email}
                  </p>

                </div>


              </div>



              <Separator />



              <div className="space-y-4">


                <div>

                  <p className="text-sm text-muted-foreground">
                    Role
                  </p>

                  <Badge className="mt-1">
                    ADMIN
                  </Badge>

                </div>



                <div>

                  <p className="text-sm text-muted-foreground">
                    Account Status
                  </p>

                  <Badge
                    variant="outline"
                    className="mt-1"
                  >
                    Active
                  </Badge>

                </div>


              </div>


            </CardContent>

          </Card>



          {/* Edit Profile */}

          <Card className="lg:col-span-2">

            <CardHeader>

              <CardTitle>
                Edit Profile
              </CardTitle>

              <CardDescription>
                Update your account information
              </CardDescription>

            </CardHeader>



            <CardContent>

              <form
                onSubmit={
                  handleUpdateProfile
                }
                className="space-y-5"
              >


                <div className="space-y-2">

                  <Label htmlFor="name">
                    Full Name
                  </Label>

                  <Input

                    id="name"

                    value={name}

                    onChange={(event) =>
                      setName(
                        event.target.value
                      )
                    }

                  />

                </div>



                <div className="space-y-2">

                  <Label htmlFor="email">
                    Email
                  </Label>

                  <Input

                    id="email"

                    value={email}

                    disabled

                  />

                  <p className="text-xs text-muted-foreground">
                    Email cannot be changed.
                  </p>

                </div>



                <Button
                  type="submit"
                  disabled={loading}
                >

                  {loading
                    ? "Saving..."
                    : "Save Changes"}

                </Button>


              </form>

            </CardContent>

          </Card>


        </div>



        {/* Change Password */}

        <Card>

          <CardHeader>

            <CardTitle>
              Change Password
            </CardTitle>

            <CardDescription>
              Update your account password
            </CardDescription>

          </CardHeader>



          <CardContent>

            <form

              onSubmit={
                handleChangePassword
              }

              className="max-w-xl space-y-5"

            >


              <div className="space-y-2">

                <Label htmlFor="currentPassword">
                  Current Password
                </Label>

                <Input

                  id="currentPassword"

                  type="password"

                  value={
                    currentPassword
                  }

                  onChange={(event) =>
                    setCurrentPassword(
                      event.target.value
                    )
                  }

                />

              </div>



              <div className="space-y-2">

                <Label htmlFor="newPassword">
                  New Password
                </Label>

                <Input

                  id="newPassword"

                  type="password"

                  value={newPassword}

                  onChange={(event) =>
                    setNewPassword(
                      event.target.value
                    )
                  }

                />

              </div>



              <div className="space-y-2">

                <Label htmlFor="confirmPassword">
                  Confirm New Password
                </Label>

                <Input

                  id="confirmPassword"

                  type="password"

                  value={
                    confirmPassword
                  }

                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value
                    )
                  }

                />

              </div>



              <Button

                type="submit"

                disabled={
                  passwordLoading
                }

              >

                {passwordLoading
                  ? "Updating..."
                  : "Change Password"}

              </Button>


            </form>

          </CardContent>

        </Card>


      </div>


    </DashboardLayout>

  );

}