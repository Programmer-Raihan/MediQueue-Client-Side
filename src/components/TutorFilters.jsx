"use client";
import TutorCard from './TutorCard';
import { useState } from "react";
import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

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

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Search Tutor
                    </label>
                    <Input
                        placeholder="Search tutors by name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Start Date
                    </label>
                    <Input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        End Date
                    </label>
                    <Input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                    />
                </div>

                <div className="flex flex-col">
                    <label className="block text-sm font-medium mb-2">
                        &nbsp;
                    </label>
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                            setSearch("");
                            setStartDate("");
                            setEndDate("");
                        }}
                    >
                        Reset Filters
                    </Button>
                </div>

            </div>


            {(search || startDate || endDate) && (
                <p className="mb-4">
                    Showing {filteredTutors.length}{" "}
                    {filteredTutors.length === 1 ? "tutor" : "tutors"}
                </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTutors.map((tutor) => (
                    <TutorCard key={tutor._id} tutor={tutor} />
                ))}
            </div>
        </div>
    );
}
