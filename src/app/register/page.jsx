
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
    const router = useRouter();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const registeredData = Object.fromEntries(formData.entries());

        const { name, email, image, password } = registeredData;
        console.log(registeredData)

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
            setError("Password must contain uppercase and lowercase letters.");
            return;
        }

        setError("");
        setLoading(true);

        try {
            const { error } = await signUp.email({
                name,
                email,
                password,
                image,
            });

            if (error) {
                setError(error.message);
                toast.error(error.message);
                return;
            }

            toast.success("Registration successful!");
            router.push("/login");

        } catch {
            setError("Something went wrong. Please try again.");
            toast.error("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-10">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Account</CardTitle>
                    <CardDescription>
                        Register for your MediQueue account.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-4">

                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Your full name"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Your email"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Photo URL</Label>
                            <Input
                                id="image"
                                name="image"
                                type="url"
                                placeholder="https://example.com/photo.jpg"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Create a password"
                                required
                            />
                            <p className="text-xs text-muted-foreground">
                                Minimum 6 characters, including uppercase and lowercase letters.
                            </p>
                        </div>

                        {error && (
                            <p className="text-sm text-red-500">{error}</p>
                        )}

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Register"}
                        </Button>

                    </form>

                    <p className="mt-5 text-center text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="text-blue-600 font-medium">
                            Login
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
