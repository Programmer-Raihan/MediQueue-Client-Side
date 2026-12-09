
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

import {
  getMyTutors,
  updateTutor,
  deleteTutor,
} from "@/lib/api";

import { getAuthToken } from "@/lib/auth-token";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function MyTutors() {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit states
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  // Delete states
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Fetch tutors
  useEffect(() => {
    const fetchMyTutors = async () => {
      try {
        const token = await getAuthToken({ forceRefresh: true });

        if (!token) {
          throw new Error("Please login first.");
        }

        const data = await getMyTutors(token);
        setTutors(data);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyTutors();
  }, []);

  // Open edit dialog
  const handleEdit = (tutor) => {
    setSelectedTutor({ ...tutor });
    setUpdateError("");
    setEditOpen(true);
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSelectedTutor((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update tutor
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!selectedTutor) return;

    setUpdating(true);
    setUpdateError("");

    try {
      const token = await getAuthToken({ forceRefresh: true });

      if (!token) {
        throw new Error("Please login first.");
      }

      const tutorData = {
        tutorName: selectedTutor.tutorName.trim(),
        photo: selectedTutor.photo.trim(),
        category: selectedTutor.category.trim(),
        availableSchedule: selectedTutor.availableSchedule.trim(),
        hourlyFee: Number(selectedTutor.hourlyFee),
        totalSlot: Number(selectedTutor.totalSlot),
        sessionStartDate: selectedTutor.sessionStartDate,
        institution: selectedTutor.institution.trim(),
        experience: selectedTutor.experience.trim(),
        location: selectedTutor.location.trim(),
        teachingMode: selectedTutor.teachingMode,
      };

      await updateTutor(selectedTutor._id, tutorData, token);

      setTutors((prev) =>
        prev.map((tutor) =>
          tutor._id === selectedTutor._id
            ? { ...tutor, ...tutorData }
            : tutor
        )
      );

      setEditOpen(false);
      setSelectedTutor(null);
    } catch (err) {
      setUpdateError(err.message || "Failed to update tutor.");
    } finally {
      setUpdating(false);
    }
  };

  // Open delete confirmation
  const handleDeleteClick = (tutor) => {
    setDeleteTarget(tutor);
    setDeleteError("");
    setDeleteOpen(true);
  };

  // Delete tutor
  const handleDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    setDeleteError("");

    try {
      const token = await getAuthToken({ forceRefresh: true });

      if (!token) {
        throw new Error("Please login first.");
      }

      await deleteTutor(deleteTarget._id, token);

      setTutors((prev) =>
        prev.filter((tutor) => tutor._id !== deleteTarget._id)
      );

      setDeleteOpen(false);
      setDeleteTarget(null);
    } catch (err) {
      setDeleteError(err.message || "Failed to delete tutor.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Loading your tutors..." />;
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          My Tutors
        </h1>

        <p className="text-muted-foreground mt-2">
          Manage your tutor profiles.
        </p>

        <Badge variant="secondary" className="mt-4">
          Total Profiles: {tutors.length}
        </Badge>
      </div>

      {/* Tutor Cards */}
      {tutors.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <h2 className="text-xl font-semibold">
              No tutor profiles found
            </h2>

            <p className="text-muted-foreground mt-2 mb-6">
              You haven't added any tutor profiles yet.
            </p>

            <Button asChild>
              <a href="/add-tutor">Add Tutor</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <Card key={tutor._id} className="overflow-hidden">
              <div className="relative w-full h-52">
                <Image
                  src={tutor.photo}
                  alt={tutor.tutorName}
                  fill
                  className="object-cover"
                />
              </div>

              <CardHeader>
                <CardTitle>{tutor.tutorName}</CardTitle>
                <CardDescription>
                  {tutor.category}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-2">
                <p>
                  <strong>Fee:</strong> ৳{tutor.hourlyFee}/hr
                </p>

                <p>
                  <strong>Available Slots:</strong> {tutor.totalSlot}
                </p>

                <p>
                  <strong>Location:</strong> {tutor.location}
                </p>

                <p>
                  <strong>Teaching Mode:</strong> {tutor.teachingMode}
                </p>
              </CardContent>

              <CardFooter className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleEdit(tutor)}
                >
                  Update
                </Button>

                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={() => handleDeleteClick(tutor)}
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Update Tutor Profile</DialogTitle>
            <DialogDescription>
              Update your tutor information below.
            </DialogDescription>
          </DialogHeader>

          {selectedTutor && (
            <form onSubmit={handleUpdate} className="space-y-4">
              {[
                { name: "tutorName", label: "Tutor Name" },
                { name: "photo", label: "Profile Photo URL", type: "url" },
                { name: "category", label: "Subject / Category" },
                { name: "availableSchedule", label: "Available Days & Time" },
                { name: "hourlyFee", label: "Hourly Fee", type: "number", min: "1" },
                { name: "totalSlot", label: "Available Slots", type: "number", min: "0" },
                { name: "sessionStartDate", label: "Session Start Date", type: "date" },
                { name: "institution", label: "Institution" },
                { name: "experience", label: "Experience" },
                { name: "location", label: "Location" },
              ].map((field) => (
                <div key={field.name} className="space-y-2">
                  <Label htmlFor={field.name}>{field.label}</Label>
                  <Input
                    id={field.name}
                    name={field.name}
                    type={field.type || "text"}
                    min={field.min}
                    value={selectedTutor[field.name] ?? ""}
                    onChange={handleChange}
                    required
                  />
                </div>
              ))}

              <div className="space-y-2">
                <Label htmlFor="teachingMode">Teaching Mode</Label>

                <select
                  id="teachingMode"
                  name="teachingMode"
                  value={selectedTutor.teachingMode || ""}
                  onChange={handleChange}
                  required
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Select teaching mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Both">Both</option>
                </select>
              </div>

              {updateError && (
                <p className="text-sm text-destructive">
                  {updateError}
                </p>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditOpen(false)}
                  disabled={updating}
                >
                  Cancel
                </Button>

                <Button type="submit" disabled={updating}>
                  {updating ? (
                    <>
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you absolutely sure?
            </AlertDialogTitle>

            <AlertDialogDescription>
              This will permanently delete the tutor profile
              {deleteTarget && ` of ${deleteTarget.tutorName}`}.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {deleteError && (
            <p className="text-sm text-destructive">
              {deleteError}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </main>
  );
}
