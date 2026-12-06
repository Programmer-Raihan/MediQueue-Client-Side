"use client"
import { use, useEffect, useState } from "react";
import { Button } from '@/components/ui/button';
import { tutorDetails } from '@/lib/api';
import Image from 'next/image';
import React from 'react'

export default function TutorDetailsPage({ params }) {
  const { id } = use(params);

  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
    useEffect(() => {
    const fetchTutor = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("JWT token not found");
        }

        const data = await tutorDetails(id, token);
        setTutor(data);

      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTutor();
  }, [id]);

    if (loading) {
    return <p className="text-center py-10">Loading tutor details...</p>;
  }

  if (!tutor) {
    return <p className="text-center py-10">Tutor not found.</p>;
  }



  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* Tutor Image */}
        <div className="relative h-[450px] w-full overflow-hidden rounded-2xl">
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

            <p className="text-gray-500 mt-2">
              {tutor.institution}
            </p>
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

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Experience</span>
              <span className="font-medium">{tutor.experience}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Availability</span>
              <span className="font-medium">{tutor.availableSchedule}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Available Slots</span>
              <span className="font-medium">{tutor.totalSlot}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Start Date</span>
              <span className="font-medium">{tutor.sessionStartDate}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Location</span>
              <span className="font-medium">{tutor.location}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="text-gray-500">Teaching Mode</span>
              <span className="font-medium">{tutor.teachingMode}</span>
            </div>

          </div>

          {/* Booking Button */}
          <Button className="w-full bg-blue-800 hover:bg-blue-600 h-12 text-base">
            Book Session
          </Button>

        </div>
      </div>
    </div>
  );
}
