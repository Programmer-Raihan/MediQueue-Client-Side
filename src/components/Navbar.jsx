
"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar({ user = null }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="border-b bg-background">
      <div className="max-w-7xl mx-auto px-4">

        {/* Navbar Header */}
        <div className="flex items-center justify-between py-3">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <GraduationCap size={30} />
            <span className="text-xl text-blue-600 font-bold">
              MediQueue
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5">

            <Link href="/">Home</Link>
            <Link href="/tutors">Tutors</Link>

            {user ? (
              <>
                <Link href="/add-tutor">Add Tutor</Link>
                <Link href="/my-tutors">My Tutors</Link>
                <Link href="/my-booked-sessions">
                  My Booked Sessions
                </Link>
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

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="md:hidden p-2 rounded-md hover:bg-accent"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden flex flex-col gap-4 pb-4"
          >
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/tutors" onClick={closeMenu}>Tutors</Link>

            {user ? (
              <>
                <Link href="/add-tutor" onClick={closeMenu}>
                  Add Tutor
                </Link>

                <Link href="/my-tutors" onClick={closeMenu}>
                  My Tutors
                </Link>

                <Link href="/my-booked-sessions" onClick={closeMenu}>
                  My Booked Sessions
                </Link>
              </>
            ) : (
              <div className="flex gap-2">
                <Button asChild variant="outline">
                  <Link href="/login" onClick={closeMenu}>Login</Link>
                </Button>

                <Button asChild>
                  <Link href="/register" onClick={closeMenu}>Register</Link>
                </Button>
              </div>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}
