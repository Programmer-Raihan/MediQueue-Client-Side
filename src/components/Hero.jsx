"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Link from "next/link";

const slides = [
  {
    image: "/images/image1.jpg",
    title: "Find the Right Tutor",
    text: "Book Session",
    link: "/session",
    description: "Connect with experienced tutors and learn at your own pace.",
  },
  {
    image: "/images/image2.jpg",
    title: "Learn Without Limits",
    text: "Explore courses",
    link: "/courses",
    description: "Explore different subjects and improve your skills.",
  },
  {
    image: "/images/image3.jpg",
    title: "Book Your Learning Session",
    text: "Tutors",
    link: "/tutors",
    description: "Choose a tutor and start your learning journey.",
  },
];

export default function Hero() {
  return (
    <Carousel opts={{
      align: "start",
      loop: true
    }} className="relative w-full">
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <Card className="overflow-hidden rounded-none border-0 shadow-none  py-0 gap-0">
              <CardContent className="relative flex h-120 w-full items-center p-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/50" />


                <div className="relative z-10 flex w-full justify-center px-6 sm:px-12">
                  <div className="max-w-xl space-y-4 text-center text-white">
                    <h1 className="text-3xl font-bold sm:text-5xl">
                      {slide.title}
                    </h1>

                    <p className="text-base text-slate-200 sm:text-lg">
                      {slide.description}
                    </p>

                    <Link
                      href={slide.link}
                      className="inline-block bg-white text-black hover:bg-white/90 p-2 rounded-2xl"
                    >
                      {slide.text}
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-4 z-20" />
      <CarouselNext className="right-4 z-20" />
    </Carousel>
  );
}