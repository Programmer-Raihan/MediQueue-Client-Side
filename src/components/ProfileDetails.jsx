"use client";

import { useState } from "react";
import { useSession, updateUser } from "@/lib/auth-client";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import LoadingSpinner from "./LoadingSpinner";
import Image from "next/image";

export default function ProfileDetails() {
    const { data: session, isPending, refetch } = useSession();
    const user = session?.user;

    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [name, setName] = useState("");
    const [image, setImage] = useState("");

    const startEditing = () => {
        setName(user?.name || "");
        setImage(user?.image || "");
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setName(user?.name || "");
        setImage(user?.image || "");
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        const imageUrl = image.trim();

        if (imageUrl && !/^https?:\/\/.+\..+/.test(imageUrl)) {
            toast.error("Please enter a valid image URL.");
            return;
        }

        try {
            setIsSaving(true);

            const result = await updateUser({
                name: name.trim(),
                image: imageUrl || null,
            });

            if (result.error) {
                toast.error(result.error.message || "Profile update failed.");
                return;
            }

            await refetch();

            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isPending) {
        return <LoadingSpinner text="Loading your profile..." />;
    }

    if (!user) {
        return (
            <div className="py-20 text-center">
                Please login to view your profile.
            </div>
        );
    }

    const profileImage = isEditing ? image.trim() : user.image;
    const profileName = isEditing ? name : user.name;

    return (
        <main className="min-h-[70vh] px-4 py-12">
            <div className="mx-auto max-w-2xl">
                <h1 className="mb-8 text-center text-3xl font-bold">
                    My Profile
                </h1>

                <Card>
                    <CardHeader className="items-center text-center">
                        {profileImage ? (
                            <Image
                                src={profileImage}
                                alt={profileName || "Profile"}
                                width={112}
                                height={112}
                                className="h-28 w-28 rounded-full border object-cover"
                                referrerPolicy="no-referrer"
                                unoptimized
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />
                        ) : (
                            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-blue-100 text-4xl font-bold text-blue-700">
                                {profileName?.charAt(0)?.toUpperCase() || "U"}
                            </div>
                        )}

                        <CardTitle className="pt-3 text-2xl">
                            {profileName || "User"}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        {isEditing ? (
                            <form onSubmit={handleUpdate} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Full Name
                                    </label>
                                    <Input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium">
                                        Profile Picture URL
                                    </label>
                                    <Input
                                        type="url"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        placeholder="https://example.com/photo.jpg"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Leave empty to remove your profile picture.
                                    </p>
                                </div>

                                <div className="rounded-lg border p-4">
                                    <p className="text-sm text-muted-foreground">
                                        Email Address
                                    </p>
                                    <p className="mt-1 break-all font-medium">
                                        {user.email || "Not available"}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <Button
                                        type="submit"
                                        disabled={isSaving}
                                        className="flex-1"
                                    >
                                        {isSaving ? (
                                            <>
                                                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                                Saving...
                                            </>
                                        ) : (
                                            "Save Changes"
                                        )}
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={cancelEditing}
                                        disabled={isSaving}
                                        className="flex-1"
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <div className="rounded-lg border p-4">
                                    <p className="text-sm text-muted-foreground">
                                        Full Name
                                    </p>
                                    <p className="mt-1 font-medium">
                                        {user.name || "Not available"}
                                    </p>
                                </div>

                                <div className="rounded-lg border p-4">
                                    <p className="text-sm text-muted-foreground">
                                        Email Address
                                    </p>
                                    <p className="mt-1 break-all font-medium">
                                        {user.email || "Not available"}
                                    </p>
                                </div>

                                <Button onClick={startEditing} className="w-full">
                                    Edit Profile
                                </Button>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
