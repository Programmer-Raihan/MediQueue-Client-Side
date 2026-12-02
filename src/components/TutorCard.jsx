import Image from 'next/image';
import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import TutorFilters from './TutorFilters';

const fetchCourses = async () => {

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tutors`)
  const data = await res.json()
  return data || [];
}
export default async function TutorPage() {
  const tutors = await fetchCourses()
  console.log(tutors)

  return (

    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-3">
        All Tutors
      </h1>

      <p className="text-center mb-8">
        Total Tutors: {tutors.length}
      </p>
      <TutorFilters tutors={tutors}/>

      
    </div>


  )
}
