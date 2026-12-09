
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import LoadingSpinner from "./LoadingSpinner";
import { createBooking, tutorDetails } from "@/lib/api";
import { fetchWithAutoRefresh } from "@/lib/auth-token";
import { useSession } from "@/lib/auth-client";

export default function TutorDetailsPage({ tutorId }) {
    const { data: session, isPending } = useSession();

    const [tutor, setTutor] = useState(null);
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [studentName, setStudentName] = useState("");
    const [phone, setPhone] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (isPending) return;

        const fetchTutor = async () => {
            try {
                const data = await fetchWithAutoRefresh((token) =>
                    tutorDetails(tutorId, token)
                );
                setTutor(data);
            } catch (error) {
                console.error("Tutor fetch failed:", error);
                toast.error(error?.message || "Unable to load tutor details.");
                setTutor(null);
            } finally {
                setLoading(false);
            }
        };

        fetchTutor();
    }, [tutorId, isPending]);

    const isBeforeStartDate = () => {
        if (!tutor?.sessionStartDate) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const startDate = new Date(tutor.sessionStartDate);
        startDate.setHours(0, 0, 0, 0);

        if (Number.isNaN(startDate.getTime())) return false;
        return today < startDate;
    };

    const handleOpenModal = () => {
        if (!tutor) return;

        if (Number(tutor.totalSlot) <= 0) {
            toast.error("No available slots left.");
            return;
        }

        if (isBeforeStartDate()) {
            toast.error("Booking is not available yet for this tutor");
            return;
        }

        setStudentName(session?.user?.name || "");
        setPhone("");
        setIsModalOpen(true);
    };

    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        if (!tutor) return;

        const studentEmail = session?.user?.email;
        if (!studentEmail) {
            toast.error("Please login again to book a session.");
            return;
        }

        if (!studentName.trim() || !phone.trim()) {
            toast.error("Please fill in your name and phone number.");
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                tutorId: tutor._id,
                tutorName: tutor.tutorName,
                studentName: studentName.trim(),
                studentEmail,
                phone: phone.trim(),
                status: "booked",
            };

            const res = await fetchWithAutoRefresh((token) =>
                createBooking(payload, token)
            );

            setTutor((prev) => ({
                ...prev,
                totalSlot:
                    typeof res?.updatedSlot === "number"
                        ? res.updatedSlot
                        : Math.max(0, Number(prev.totalSlot) - 1),
            }));

            toast.success(res?.message || "Session booked successfully!");
            setIsModalOpen(false);
            setPhone("");
        } catch (error) {
            console.error("Booking failed:", error);
            toast.error(error?.message || "Failed to book session.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading || isPending) {
        return <LoadingSpinner text="Loading tutor details..." />;
    }

    if (!tutor) {
        return <p className="text-center py-10">Tutor not found.</p>;
    }

    const slotCount = Number(tutor.totalSlot ?? 0);

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                {/* Tutor Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                        src={tutor.photo}
                        alt={tutor.tutorName}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Tutor Information */}
                <div className="space-y-6">
                    <div>
                        <span className="text-sm font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                            {tutor.category}
                        </span>

                        <h1 className="text-3xl md:text-4xl font-bold mt-4">
                            {tutor.tutorName}
                        </h1>

                        <p className="text-gray-500 mt-2">{tutor.institution}</p>
                    </div>

                    {/* Fee */}
                    <div className="bg-blue-50 p-5 rounded-xl">
                        <p className="text-sm text-gray-600">Hourly Fee</p>
                        <p className="text-3xl font-bold text-blue-800">
                            ৳{tutor.hourlyFee}
                            <span className="text-sm font-normal text-gray-500"> / hour</span>
                        </p>
                    </div>

                    {/* Details */}
                    <div className="space-y-4">
                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Experience</span>
                            <span className="font-medium">{tutor.experience}</span>
                        </div>

                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Availability</span>
                            <span className="font-medium">{tutor.availableSchedule}</span>
                        </div>

                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Available Slots</span>
                            <span className="font-medium">{slotCount}</span>
                        </div>

                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Start Date</span>
                            <span className="font-medium">{tutor.sessionStartDate}</span>
                        </div>

                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Location</span>
                            <span className="font-medium">{tutor.location}</span>
                        </div>

                        <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-gray-500">Teaching Mode</span>
                            <span className="font-medium">{tutor.teachingMode}</span>
                        </div>
                    </div>

                    {slotCount <= 0 && (
                        <p className="text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                            This session is fully booked. You can&apos;t join at the moment.
                        </p>
                    )}

                    {/* Booking Button */}
                    <Button
                        type="button"
                        onClick={handleOpenModal}
                        disabled={slotCount <= 0}
                        className="w-full bg-blue-800 hover:bg-blue-600 h-12 text-base disabled:opacity-50"
                    >
                        Book Session
                    </Button>
                </div>
            </div>

            {/* Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
                        <div className="flex items-center justify-between border-b pb-3">
                            <h2 className="text-xl font-bold">Book Session</h2>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                className="text-sm text-gray-500 hover:text-gray-800"
                            >
                                Close
                            </button>
                        </div>

                        <form onSubmit={handleBookingSubmit} className="space-y-4">
                            <div className="space-y-1">
                                <Label>Tutor ID</Label>
                                <Input value={tutor._id} readOnly className="bg-gray-100" />
                            </div>

                            <div className="space-y-1">
                                <Label>Tutor Name</Label>
                                <Input
                                    value={tutor.tutorName}
                                    readOnly
                                    className="bg-gray-100"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label>Student Email</Label>
                                <Input
                                    value={session?.user?.email || ""}
                                    readOnly
                                    className="bg-gray-100"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="studentName">Student Name</Label>
                                <Input
                                    id="studentName"
                                    value={studentName}
                                    onChange={(e) => setStudentName(e.target.value)}
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="Enter your phone number"
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <Label>Book Status</Label>
                                <Input value="booked" readOnly className="bg-gray-100" />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                    disabled={submitting}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-blue-800 hover:bg-blue-600"
                                >
                                    {submitting ? (
                                        <>
                                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                            Booking...
                                        </>
                                    ) : (
                                        "Confirm Booking"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
