import { Film, Mail, Phone } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-700 text-white mt-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Copyright */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Film className="w-8 h-8" />
              <span className="text-2xl font-bold">Movie Z</span>
            </div>
            <p className="text-sm text-white/80">
              © 2024 Movie Z. All Rights Reserved.
            </p>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Email:</span>
              </div>
              <a
                href="mailto:support@moviez.com"
                className="text-white/90 hover:text-white transition-colors pl-6"
              >
                support@moviez.com
              </a>
              <div className="flex items-center gap-2 mt-2">
                <Phone className="w-4 h-4" />
                <span>Phone:</span>
              </div>
              <a
                href="tel:+97611123-4567"
                className="text-white/90 hover:text-white transition-colors pl-6"
              >
                +976 (11) 123-4567
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">Follow us</h3>
            <div className="flex flex-wrap gap-4 text-sm">
              <Link
                href="https://facebook.com"
                target="_blank"
                className="hover:text-white/80 transition-colors"
              >
                Facebook
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                className="hover:text-white/80 transition-colors"
              >
                Instagram
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                className="hover:text-white/80 transition-colors"
              >
                Twitter
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                className="hover:text-white/80 transition-colors"
              >
                Youtube
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
