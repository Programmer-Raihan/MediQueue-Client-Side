import React from 'react';
import { fetchTutors } from '@/lib/api';
import TutorFilters from '@/components/TutorFilters';

export const metadata = {
  title: "Tutors",
};
export default async function TutorPage() {
  const tutors = await fetchTutors();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-3">
        All Tutors
      </h1>

      <p className="text-center mb-8">
        Total Tutors: {tutors.length}
      </p>

      <TutorFilters />
    </div>
  );
}