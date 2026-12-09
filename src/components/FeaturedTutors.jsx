import React, { Suspense } from "react";
import { featuredTutors } from "@/lib/api";
import TutorCard from "./TutorCard";
import LoadingSpinner from "./LoadingSpinner";

async function FeaturedTutorsContent() {
  const tutors = await featuredTutors();

  if (!tutors || tutors.length === 0) {
    return (
      <p className="py-10 text-center text-muted-foreground">
        No tutors available at the moment.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {tutors.map((tutor) => (
        <TutorCard key={tutor._id} tutor={tutor} />
      ))}
    </div>
  );
}

export default function FeaturedTutors() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-3 text-center text-3xl font-bold">
        Featured Tutors
      </h2>

      <p className="mb-8 text-center">
        Explore our top 6 tutors
      </p>

      <Suspense fallback={<LoadingSpinner text="Loading featured tutors..." />}>
        <FeaturedTutorsContent />
      </Suspense>
    </section>
  );
}
