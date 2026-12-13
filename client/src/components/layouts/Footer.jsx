import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex flex-wrap justify-between gap-10">

          {/* Company */}
          <div className="flex-1 min-w-[250px]">
            <h2 className="text-3xl font-bold text-amber-400 mb-4">
              ☕ Aroma Brew
            </h2>

            <p className="text-gray-300 leading-7">
              Experience the perfect blend of premium coffee, fresh pastries,
              and a cozy atmosphere. Every cup is brewed with passion and
              served with love.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center hover:bg-amber-500 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center hover:bg-amber-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center hover:bg-amber-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-amber-700 flex items-center justify-center hover:bg-amber-500 transition"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="min-w-[180px]">
            <h3 className="text-xl font-semibold mb-5 text-amber-400">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-amber-400">Home</a></li>
              <li><a href="#" className="hover:text-amber-400">About</a></li>
              <li><a href="#" className="hover:text-amber-400">Menu</a></li>
              <li><a href="#" className="hover:text-amber-400">Gallery</a></li>
              <li><a href="#" className="hover:text-amber-400">Contact</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="min-w-[220px]">
            <h3 className="text-xl font-semibold mb-5 text-amber-400">
              Opening Hours
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Monday - Friday</li>
              <li>8:00 AM – 9:00 PM</li>

              <li className="pt-2">Saturday</li>
              <li>9:00 AM – 10:00 PM</li>

              <li className="pt-2">Sunday</li>
              <li>9:00 AM – 8:00 PM</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-[260px]">
            <h3 className="text-xl font-semibold mb-5 text-amber-400">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-start gap-3">
                <MdLocationOn className="text-amber-400 text-xl mt-1" />
                <p>123 Coffee Street, Downtown, New York</p>
              </div>

              <div className="flex items-center gap-3">
                <MdPhone className="text-amber-400 text-xl" />
                <p>+1 987 654 3210</p>
              </div>

              <div className="flex items-center gap-3">
                <MdEmail className="text-amber-400 text-xl" />
                <p>hello@aromabrew.com</p>
              </div>

            </div>
          </div>

        </div>

        <div className="border-t border-amber-800 mt-12 pt-6 flex flex-wrap justify-between items-center gap-4">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Aroma Brew. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-amber-400">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-amber-400">
              Terms & Conditions
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}