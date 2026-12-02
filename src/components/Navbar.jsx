
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar({ user = null }) {
  return (
    <nav className="border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <GraduationCap size={30} />
          <span className="text-xl text-blue-600 font-bold">
            MediQueue
          </span>
        </Link>

        {/* Navigation links */}
        <div className="flex flex-wrap items-center gap-5">

          <Link href="/">Home</Link>

          <Link href="/tutors">Tutors</Link>

          {user ? (
            <>
              <Link href="/add-tutor">Add Tutor</Link>

              <Link href="/my-tutors">My Tutors</Link>

              <Link href="/my-booked-sessions">
                My Booked Sessions
              </Link>

              {/* Profile dropdown will be added next */}
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="outline">
                <Link href="/login">Login</Link>
              </Button>

              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
}
