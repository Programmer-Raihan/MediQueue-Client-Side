import React from "react";
import {
  GraduationCap,
  CalendarDays,
  Clock,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

const features = [
  {
    icon: GraduationCap,
    title: "Experienced Tutors",
    description:
      "Connect with experienced tutors from different academic backgrounds who can guide you toward your learning goals.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Scheduling",
    description:
      "Choose available sessions that fit your daily routine and manage your learning schedule with ease.",
  },
  {
    icon: Clock,
    title: "Easy Booking",
    description:
      "Find your preferred tutor and book a session through a simple and convenient booking process.",
  },
  {
    icon: ShieldCheck,
    title: "Organized Management",
    description:
      "Keep track of your booked sessions and manage your tutoring activities from one convenient platform.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose MediQueue?
        </h2>

        <p className=" leading-relaxed">
          At MediQueue, we believe quality education should be accessible
          and convenient for everyone. We make finding tutors and managing
          learning sessions easier so students can focus more on learning.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <Card
              key={index}
              className=" shadow-blue-100 hover:shadow-lg"
            >
              <CardHeader>
                <div className="w-fit p-3 rounded-xl mb-3">
                  <Icon size={28} />
                </div>

                <CardTitle className="text-lg">
                  {feature.title}
                </CardTitle>

                <CardDescription className="leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}