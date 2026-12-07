
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Menu, X, ChevronDown, Fullscreen } from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";
import toast from "react-hot-toast";
import Image from "next/image";
import { clearAuthToken } from "@/lib/auth-token";

export default function Navbar() {
  const router = useRouter();

  const { data: session, isPending, refetch } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const user = session?.user;

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Logout failed.");
      return;
    }
    clearAuthToken();
    await refetch();

    setIsProfileOpen(false);
    closeMenu();

    toast.success("Logged out successfully!");
    router.replace("/");
  };

  const primaryLink =
    "inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90";

  const outlineLink =
    "inline-flex h-9 items-center justify-center rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent";
  const profileMenu = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        className="flex items-center gap-2 rounded-md p-1 hover:bg-accent"
      >
        {user?.image ? (
          <Image
            src={user?.image}
            alt="Profile"
            width={100}
            height={100}
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        )}

        <ChevronDown size={16} />
      </button>

      {isProfileOpen && (
        <div className="absolute right-0 top-12 z-50 w-40 rounded-md border bg-background p-2 shadow-md">
          <Link
            href="/profile"
            onClick={() => setIsProfileOpen(false)}
            className="block rounded-md px-3 py-2 text-sm hover:bg-accent"
          >
            Profile
          </Link>

          <button
            onClick={handleLogout}
            className="w-full text-left rounded-md px-3 py-2 text-sm text-red-600 hover:bg-accent"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="border-b bg-background">
      <div className="max-w-7xl mx-auto px-4">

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

            {!isPending && (
              user ? (
                <>
                  <Link href="/add-tutor">Add Tutor</Link>
                  <Link href="/my-tutors">My Tutors</Link>
                  <Link href="/my-booked-sessions">
                    My Booked Sessions
                  </Link>
                  {profileMenu}
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login" className={outlineLink}>
                    Login
                  </Link>
                  <Link href="/register" className={primaryLink}>
                    Register
                  </Link>
                </div>
              )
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

            {!isPending && (
              user ? (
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

                  <Link href="/profile" onClick={closeMenu}>
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="text-left text-red-600"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className={outlineLink}
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className={primaryLink}
                  >
                    Register
                  </Link>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
