
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  GraduationCap,
  Menu,
  Lock,
  UserRound,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export default function Navbar({ user = null, onLogout }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // All navigation links
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Tutors", href: "/tutors" },
    { name: "Add Tutor", href: "/add-tutor", private: true },
    { name: "My Tutors", href: "/my-tutors", private: true },
    {
      name: "My Booked Sessions",
      href: "/my-bookings",
      private: true,
    },
  ];

  // Redirect logged-out users to login
  const getLinkHref = (link) => {
    if (link.private && !user) {
      return `/login?redirect=${encodeURIComponent(link.href)}`;
    }

    return link.href;
  };

  // Active link styling
  const getLinkClass = (href) => {
    const active = pathname === href;

    return `flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary ${
      active ? "text-primary" : "text-muted-foreground"
    }`;
  };

  // Profile information
  const userName = user?.name || "User";
  const userEmail = user?.email || "";
  const userPhoto = user?.photoURL || user?.photo || user?.image || "";
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLogout = () => {
    setMobileOpen(false);
    onLogout?.();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />

          <span className="text-xl font-bold tracking-tight">
            MediQueue
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={getLinkHref(link)}
              className={getLinkClass(link.href)}
            >
              {link.name}

              {/* {link.private && !user && (
                <Lock className="h-3 w-3" />
              )} */}
            </Link>
          ))}
        </div>

        {/* Desktop authentication */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    aria-label="Open profile menu"
                    className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                }
              >
                <Avatar>
                  <AvatarImage src={userPhoto} alt={userName} />
                  <AvatarFallback>{userInitial}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col gap-1">
                    <span>{userName}</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {userEmail}
                    </span>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  render={<Link href="/profile" />}
                >
                  <UserRound className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" render={<Link href="/login" />}>
                Login
              </Button>

              <Button render={<Link href="/register" />}>
                Register
              </Button>
            </>
          )}
        </div>

        {/* Mobile navigation */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation menu"
              />
            }
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>

          <SheetContent side="right" className="w-[320px] sm:w-[360px]">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                MediQueue
              </SheetTitle>
            </SheetHeader>

            <div className="mt-8 flex flex-col gap-6 px-4">

              {/* Mobile links */}
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={getLinkHref(link)}
                    onClick={() => setMobileOpen(false)}
                    className={getLinkClass(link.href)}
                  >
                    {link.name}

                    {/* {link.private && !user && (
                      <Lock className="h-3 w-3" />
                    )} */}
                  </Link>
                ))}
              </div>

              <div className="border-t pt-5">

                {user ? (
                  <div className="flex flex-col gap-4">

                    <Link
                      href="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3"
                    >
                      <Avatar>
                        <AvatarImage src={userPhoto} alt={userName} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                      </Avatar>

                      <div className="flex flex-col">
                        <span className="text-sm font-medium">
                          {userName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {userEmail}
                        </span>
                      </div>
                    </Link>

                    <Button
                      variant="outline"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>

                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="outline"
                      render={<Link href="/login" />}
                      onClick={() => setMobileOpen(false)}
                    >
                      Login
                    </Button>

                    <Button
                      render={<Link href="/register" />}
                      onClick={() => setMobileOpen(false)}
                    >
                      Register
                    </Button>
                  </div>
                )}

              </div>
            </div>
          </SheetContent>
        </Sheet>

      </nav>
    </header>
  );
}
