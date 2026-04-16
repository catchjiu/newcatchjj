import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">CJ</span>
              </div>
              <span className="font-bold text-white text-lg">CatchJJ</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Premier Brazilian Jiu-Jitsu academy in Taiwan. Expert coaching for all levels.
            </p>
            <div className="flex gap-3">
              {[
                { href: "https://facebook.com", label: "Facebook", abbr: "fb" },
                { href: "https://instagram.com", label: "Instagram", abbr: "ig" },
                { href: "https://youtube.com", label: "YouTube", abbr: "yt" },
              ].map(({ href, label, abbr }) => (
                <a
                  key={abbr}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-gray-800 hover:bg-purple-600 transition-colors text-xs font-bold text-gray-400 hover:text-white"
                  aria-label={label}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/#about", label: "About Us" },
                { href: "/#coaches", label: "Coaches" },
                { href: "/#schedule", label: "Schedule" },
                { href: "/#pricing", label: "Pricing" },
                { href: "/blog", label: "Blog" },
                { href: "/champions", label: "Champions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-purple-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Members */}
          <div>
            <h4 className="text-white font-semibold mb-4">Members</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/login", label: "Login" },
                { href: "/signup", label: "Sign Up" },
                { href: "/dashboard", label: "Dashboard" },
                { href: "/schedule", label: "Book a Class" },
                { href: "/training-log", label: "Training Log" },
                { href: "/#trial", label: "Free Trial" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-purple-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-purple-400 mt-0.5 shrink-0" />
                <span>Taiwan, ROC</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-purple-400 shrink-0" />
                <a href="tel:+886" className="hover:text-purple-400 transition-colors">
                  +886 (0) XXX-XXXX
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-purple-400 shrink-0" />
                <a href="mailto:info@catchjj.com" className="hover:text-purple-400 transition-colors">
                  info@catchjj.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} CatchJJ. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-purple-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-purple-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
