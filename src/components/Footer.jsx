import Link from "next/link";
import {
  FaFacebook,
  FaInstagramSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">

        {/* Tutor Services */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Tutor Services
          </h3>

          <ul className="space-y-3 text-sm text-white/80">
            <li>
              <Link
                href="/tutors"
                className="transition-colors hover:text-white"
              >
                Browse Tutors
              </Link>
            </li>

            <li>
              <Link
                href="/add-tutor"
                className="transition-colors hover:text-white"
              >
                Become a Tutor
              </Link>
            </li>

            <li>
              <Link
                href="/my-booked-sessions"
                className="transition-colors hover:text-white"
              >
                My Booked Sessions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Contact
          </h3>

          <ul className="space-y-3 break-words text-sm text-white/80">
            <li>
              Email:{" "}
              <a
                href="mailto:medique@gmail.com"
                className="hover:text-white"
              >
                medique@gmail.com
              </a>
            </li>

            <li>
              Phone:{" "}
              <a
                href="tel:+8801888999111"
                className="hover:text-white"
              >
                +88 01888999111
              </a>
            </li>

            <li>
              Location: Banani, Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Social Media
          </h3>

          <div className="flex items-center gap-4 text-2xl">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="transition-colors hover:text-blue-300"
            >
              <FaSquareXTwitter />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transition-colors hover:text-blue-300"
            >
              <FaFacebook />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-blue-300"
            >
              <FaInstagramSquare />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-blue-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/20 px-4 py-5 text-center text-sm text-white/70">
        © 2026 MediQueue. All rights reserved.
      </div>
    </footer>
  );
}
