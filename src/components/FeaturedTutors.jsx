import React from "react";
import { featuredTutors } from "@/lib/api";
import TutorCard from "./TutorCard";

export default async function FeaturedTutors() {
  const tutors = await featuredTutors();

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-3">
        Featured Tutors
      </h2>

      <p className="text-center mb-8">
        Explore our top 6 tutors
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tutors.map((tutor) => (
          <TutorCard key={tutor._id} tutor={tutor} />
        ))}
      </div>
    </section>
  );
}