import React from "react";
import { Search, CalendarCheck, BookOpen } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find Your Tutor",
    description:
      "Browse available tutors and explore their qualifications, experience, and teaching expertise to find the right match for your learning goals.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Book a Session",
    description:
      "Choose your preferred tutor, check their available schedule, and book a session that fits your convenience.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Start Learning",
    description:
      "Manage your booked sessions from your dashboard and enjoy a more organized and convenient learning experience.",
  },
];

export default function HowItWorks() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
       
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          How It Works
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          MediQueue makes finding and booking the right tutor simple and
          convenient. Follow these three easy steps to begin your learning
          journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <Card
              key={step.number}
              className="shadow-blue-100 hover:shadow-lg "
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl">
                    <Icon size={28} />
                  </div>
                  <span className="text-3xl font-bold border-2 rounded-full p-1">
                    {step.number}
                  </span>
                </div>

                <CardTitle className="text-xl">{step.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {step.description}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </section>
  );
}