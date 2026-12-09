import React from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Button } from './ui/button';
import Link from 'next/link';

export default function TutorCard({ tutor }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative w-full h-52">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
          <Image
            src={tutor.photo}
            alt={tutor.tutorName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
          />
        </div>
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
        <Button
          asChild
          className="w-full bg-blue-800 text-white hover:bg-blue-600 dark:text-white"
        >          <Link href={`/tutors/${tutor._id}`}>
            Book Session
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}