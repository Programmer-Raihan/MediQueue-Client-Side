
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  GraduationCap,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { authClient, useSession } from "@/lib/auth-client";
import toast from "react-hot-toast";
import Image from "next/image";
import { clearAuthToken } from "@/lib/auth-token";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const { data: session, isPending, refetch } = useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const user = session?.user;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getNavLink = (href) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive(href)
        ? "bg-blue-600 text-white hover:bg-blue-700"
        : "text-foreground/80 hover:bg-accent hover:text-primary"
    }`;

  const handleLogout = async () => {
    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error("Logout failed.");
        return;
      }

      clearAuthToken();
      await refetch();

      closeMenu();

      toast.success("Logged out successfully!");
      router.replace("/");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const primaryLink =
    "inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90";

  const outlineLink =
    "inline-flex h-10 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-accent";

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={!mounted}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      title={theme === "dark" ? "Light mode" : "Dark mode"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border transition-colors hover:bg-accent disabled:opacity-50"
    >
      {mounted &&
        (theme === "dark" ? (
          <Sun size={19} />
        ) : (
          <Moon size={19} />
        ))}
    </button>
  );

  const profileMenu = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        aria-label="Open profile menu"
        aria-expanded={isProfileOpen}
        className={`flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-accent ${
          isActive("/profile") ? "ring-2 ring-blue-600" : ""
        }`}
      >
        {user?.image ? (
          <Image
            src={user.image}
            alt="Profile"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        )}

        <ChevronDown size={16} />
      </button>

      {isProfileOpen && (
        <div className="absolute right-0 top-12 z-50 w-44 rounded-lg border bg-background p-2 shadow-lg">
          <Link
            href="/profile"
            onClick={closeMenu}
            className={`block rounded-md px-3 py-2 text-sm transition-colors ${
              isActive("/profile")
                ? "bg-blue-600 text-white"
                : "hover:bg-accent"
            }`}
          >
            Profile
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-md px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-accent"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <GraduationCap size={30} className="text-blue-600" />

            <span className="text-xl font-bold text-blue-600">
              MediQueue
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 lg:flex xl:gap-3">
            <Link href="/" className={getNavLink("/")}>
              Home
            </Link>

            <Link href="/tutors" className={getNavLink("/tutors")}>
              Tutors
            </Link>

            {!isPending && user && (
              <>
                <Link
                  href="/add-tutor"
                  className={getNavLink("/add-tutor")}
                >
                  Add Tutor
                </Link>

                <Link
                  href="/my-tutors"
                  className={getNavLink("/my-tutors")}
                >
                  My Tutors
                </Link>

                <Link
                  href="/my-booked-sessions"
                  className={getNavLink("/my-booked-sessions")}
                >
                  My Booked Sessions
                </Link>
              </>
            )}

            {themeButton}

            {!isPending && (
              user ? (
                profileMenu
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

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            {themeButton}

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="rounded-md p-2 transition-colors hover:bg-accent"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="flex flex-col gap-1 border-t py-4 lg:hidden"
          >
            <Link
              href="/"
              onClick={closeMenu}
              className={getNavLink("/")}
            >
              Home
            </Link>

            <Link
              href="/tutors"
              onClick={closeMenu}
              className={getNavLink("/tutors")}
            >
              Tutors
            </Link>

            {!isPending && (
              user ? (
                <>
                  <Link
                    href="/add-tutor"
                    onClick={closeMenu}
                    className={getNavLink("/add-tutor")}
                  >
                    Add Tutor
                  </Link>

                  <Link
                    href="/my-tutors"
                    onClick={closeMenu}
                    className={getNavLink("/my-tutors")}
                  >
                    My Tutors
                  </Link>

                  <Link
                    href="/my-booked-sessions"
                    onClick={closeMenu}
                    className={getNavLink("/my-booked-sessions")}
                  >
                    My Booked Sessions
                  </Link>

                  <div className="my-2 border-t" />

                  <Link
                    href="/profile"
                    onClick={closeMenu}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive("/profile")
                        ? "bg-blue-600 text-white"
                        : "hover:bg-accent"
                    }`}
                  >
                    {user?.image ? (
                      <Image
                        src={user.image}
                        alt="Profile"
                        width={36}
                        height={36}
                        className="h-9 w-9 rounded-full border object-cover"
                      />
                    ) : (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                    )}

                    Profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-accent"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 px-3 pt-3">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className={`${outlineLink} flex-1`}
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenu}
                    className={`${primaryLink} flex-1`}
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
