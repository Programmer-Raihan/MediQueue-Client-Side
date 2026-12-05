import React from 'react';
import { featuredTutors } from '@/lib/api';
import TutorFilters from './TutorFilters';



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

      <TutorFilters tutors={tutors}/>
    </section>
  );
}