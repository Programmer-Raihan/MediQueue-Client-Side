
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TutorFilters({ tutors }) {
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const filteredTutors = tutors.filter((tutor) => {
        const matchesName = tutor.tutorName
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStartDate =
            !startDate || tutor.sessionStartDate >= startDate;

        const matchesEndDate =
            !endDate || tutor.sessionStartDate <= endDate;

        return matchesName && matchesStartDate && matchesEndDate;
    });

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Input
                    placeholder="Search tutors by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />

                <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />

                <Button
                    variant="outline"
                    onClick={() => {
                        setSearch("");
                        setStartDate("");
                        setEndDate("");
                    }}
                >
                    Reset Filters
                </Button>
            </div>

            {/* <p className="mb-4">
        Showing {filteredTutors.length} tutors
      </p> */}
            {(search || startDate || endDate) && (
                <p className="mb-4">
                    Showing {filteredTutors.length}{" "}
                    {filteredTutors.length === 1 ? "tutor" : "tutors"}
                </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTutors.map((tutor) => (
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
                            <CardDescription>{tutor.category}</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-2">
                            <p><strong>Available:</strong> {tutor.availableSchedule}</p>
                            <p><strong>Fee:</strong> ৳{tutor.hourlyFee}/hr</p>
                            <p><strong>Location:</strong> {tutor.location}</p>
                            <p><strong>Teaching Mode:</strong> {tutor.teachingMode}</p>
                        </CardContent>

                        <CardFooter>
                            <Button className="w-full bg-blue-800 hover:bg-blue-600">Book Session</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

        </div>
    );
}
