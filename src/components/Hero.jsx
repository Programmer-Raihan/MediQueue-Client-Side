// "use client";
// import Image from "next/image";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// const slides = [
//   {
//     image: "/images/image1.jpg",
//     title: "Find the Right Tutor",
//     description: "Connect with experienced tutors and learn at your own pace.",
//   },
//   {
//     image: "/images/image2.jpg",
//     title: "Learn Without Limits",
//     description: "Explore different subjects and improve your skills.",
//   },
//   {
//     image: "/images/image3.jpg",
//     title: "Book Your Learning Session",
//     description: "Choose a tutor and start your learning journey.",
//   },
// ];

// export default function Hero() {
//   return (
//     <Carousel className="w-full">
//       <CarouselContent>
//         {slides.map((slides, index) => (
//           <CarouselItem key={index}>
//             <Card className="overflow-hidden border-0">
//               <CardContent className="relative flex h-[400px] w-full items-center p-0">
//                 <Image
//                   src={slides.image}
//                   alt={slides.title}
//                   fill
//                   priority={index === 0}
//                   className="object-cover"
//                 />

//                 <div className="absolute inset-0 bg-black/50" />

//                 <div className="relative z-10 max-w-xl space-y-4 p-8 text-white sm:p-12">
//                   <h1 className="text-3xl font-bold sm:text-5xl">
//                     {slides.title}
//                   </h1>
//                   <p className="text-base sm:text-lg">
//                     {slides.description}
//                   </p>
//                 </div>
//               </CardContent>
//             </Card>
//           </CarouselItem>
//         ))}
//       </CarouselContent>

//       <CarouselPrevious />
//       <CarouselNext />
//     </Carousel>
//   );
// }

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

const slides = [
  {
    image: "/images/image1.jpg",
    title: "Find the Right Tutor",
    description: "Connect with experienced tutors and learn at your own pace.",
  },
  {
    image: "/images/image2.jpg",
    title: "Learn Without Limits",
    description: "Explore different subjects and improve your skills.",
  },
  {
    image: "/images/image3.jpg",
    title: "Book Your Learning Session",
    description: "Choose a tutor and start your learning journey.",
  },
];

export default function Hero() {
  return (
    <Carousel className="relative w-full">
      <CarouselContent>
        {slides.map((slide, index) => (
          <CarouselItem key={index}>
            <Card className="overflow-hidden rounded-none border-0 shadow-none">
              <CardContent className="relative flex h-[400px] w-full items-center p-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/50" />

                <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-12">
                  <div className="max-w-xl space-y-4 text-white">
                    <h1 className="text-3xl font-bold sm:text-5xl">
                      {slide.title}
                    </h1>
                    <p className="text-base text-slate-200 sm:text-lg">
                      {slide.description}
                    </p>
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