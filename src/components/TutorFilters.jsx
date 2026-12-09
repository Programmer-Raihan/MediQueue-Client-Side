
"use client";

import { useEffect, useState } from "react";
import TutorCard from "./TutorCard";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TutorFilters() {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFilteredTutors = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) params.set("search", search.trim());
        if (startDate) params.set("startDate", startDate);
        if (endDate) params.set("endDate", endDate);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/tutors?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch tutors.");
        }

        const data = await res.json();
        setTutors(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFilteredTutors();

    return () => controller.abort();
  }, [search, startDate, endDate]);

  const handleReset = () => {
    setSearch("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div>
      {/* Filters */}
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
            max={endDate || undefined}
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
            min={startDate || undefined}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="flex flex-col justify-end">
          <Button
            variant="outline"
            className="w-full"
            onClick={handleReset}
          >
            Reset Filters
          </Button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <p className="text-center py-10 text-muted-foreground">
          Loading tutors...
        </p>
      ) : error ? (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      ) : (
        <>
          <p className="mb-4 text-sm text-muted-foreground">
            Showing {tutors.length}{" "}
            {tutors.length === 1 ? "tutor" : "tutors"}
          </p>

          {tutors.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="font-medium">No tutors found.</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Try changing your search or date filters.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutors.map((tutor) => (
                <TutorCard key={tutor._id} tutor={tutor} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
