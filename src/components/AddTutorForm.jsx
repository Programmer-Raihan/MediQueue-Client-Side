
"use client";

import { createTutor } from "@/lib/api";
import { getAuthToken } from "@/lib/auth-token";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddTutorForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);

      const tutorData = {
        tutorName: formData.get("tutorName").trim(),
        photo: formData.get("photo").trim(),
        category: formData.get("category").trim(),
        availableSchedule: formData.get("availableSchedule").trim(),
        hourlyFee: Number(formData.get("hourlyFee")),
        totalSlot: Number(formData.get("totalSlot")),
        sessionStartDate: formData.get("sessionStartDate"),
        institution: formData.get("institution").trim(),
        experience: formData.get("experience").trim(),
        location: formData.get("location").trim(),
        teachingMode: formData.get("teachingMode"),
      };

      const token = await getAuthToken({ forceRefresh: true });

      if (!token) {
        throw new Error("Please login first.");
      }

      await createTutor(tutorData, token);

      setSuccess("Tutor profile created successfully!");
      form.reset();
      router.push("/my-tutors");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">
            Register as a Tutor
          </CardTitle>
          <CardDescription>
            Provide your information to create your tutor profile.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Tutor Name */}
            <div className="space-y-2">
              <Label htmlFor="tutorName">Tutor Name</Label>
              <Input
                id="tutorName"
                name="tutorName"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Photo */}
            <div className="space-y-2">
              <Label htmlFor="photo">Profile Photo URL</Label>
              <Input
                id="photo"
                name="photo"
                type="url"
                placeholder="https://example.com/photo.jpg"
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Subject / Category</Label>
              <Input
                id="category"
                name="category"
                placeholder="e.g. Mathematics, English, Physics"
                required
              />
            </div>

            {/* Available Schedule */}
            <div className="space-y-2">
              <Label htmlFor="availableSchedule">
                Available Days & Time
              </Label>
              <Input
                id="availableSchedule"
                name="availableSchedule"
                placeholder="e.g. Sun–Thu, 7 PM – 9 PM"
                required
              />
            </div>

            {/* Hourly Fee and Total Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hourlyFee">Hourly Fee (৳)</Label>
                <Input
                  id="hourlyFee"
                  name="hourlyFee"
                  type="number"
                  min="1"
                  placeholder="e.g. 500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalSlot">Total Available Slots</Label>
                <Input
                  id="totalSlot"
                  name="totalSlot"
                  type="number"
                  min="0"
                  placeholder="e.g. 5"
                  required
                />
              </div>
            </div>

            {/* Session Start Date */}
            <div className="space-y-2">
              <Label htmlFor="sessionStartDate">
                Session Start Date
              </Label>
              <Input
                id="sessionStartDate"
                name="sessionStartDate"
                type="date"
                required
              />
            </div>

            {/* Institution */}
            <div className="space-y-2">
              <Label htmlFor="institution">Institution</Label>
              <Input
                id="institution"
                name="institution"
                placeholder="e.g. North South University"
                required
              />
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <Label htmlFor="experience">Experience</Label>
              <Input
                id="experience"
                name="experience"
                placeholder="e.g. 2 years of teaching experience"
                required
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                placeholder="e.g. Bashundhara, Dhaka"
                required
              />
            </div>

            {/* Teaching Mode */}
            <div className="space-y-2">
              <Label htmlFor="teachingMode">Teaching Mode</Label>
              <select
                id="teachingMode"
                name="teachingMode"
                required
                defaultValue=""
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="" disabled>
                  Select teaching mode
                </option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Both">Both</option>
              </select>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}
            {success && <p className="text-sm text-green-600">{success}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Add Tutor"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
