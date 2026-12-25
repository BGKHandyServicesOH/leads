'use client';

import Link from 'next/link';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      {/* Special Offer Banner */}
      <div className="bg-gradient-to-r from-amber-500 to-amber-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 text-center">
            <span className="text-white font-semibold">Special Offer:</span>
            <span className="text-white">Save on Roofing Replacement Projects!</span>
            <a 
              href="tel:+15672848733" 
              className="bg-white text-amber-600 px-4 py-2 rounded-lg font-bold hover:bg-amber-50 transition"
            >
              Call for Details: (567) 284-8733
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">BGK Handy Services</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Trusted home repair and maintenance since 2008. Licensed & insured professionals serving Lima, Ohio and surrounding areas.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com" 
                className="text-amber-400 hover:text-amber-300 transition text-lg"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://www.twitter.com" 
                className="text-amber-400 hover:text-amber-300 transition text-lg"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#services" className="text-gray-400 hover:text-amber-400 transition">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="text-gray-400 hover:text-amber-400 transition">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-amber-400 transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-amber-400 transition">
                  Roofing Services
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-amber-400 transition">
                  Handyman Services
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-amber-400 transition">
                  Property Maintenance
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-amber-400 transition">
                  Emergency Repairs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <FaPhone className="text-amber-400" />
                <a 
                  href="tel:+15672848733" 
                  className="text-gray-400 hover:text-amber-400 transition"
                >
                  (567) 284-8733
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-amber-400" />
                <a 
                  href="mailto:info@bgkhandyservices.com" 
                  className="text-gray-400 hover:text-amber-400 transition text-sm"
                >
                  info@bgkhandyservices.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-amber-400 mt-1" />
                <span className="text-gray-400 text-sm">Lima, Ohio 45801</span>
              </li>
            </ul>
            <div className="mt-4">
              <a 
                href="https://wa.me/15672848733"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Legal Links */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-amber-400 transition">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms-and-conditions" className="hover:text-amber-400 transition">
                Terms & Conditions
              </Link>
              <span>•</span>
              <a href="#contact" className="hover:text-amber-400 transition">
                Contact
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-400 text-center md:text-right">
              <p>
                © {currentYear} BGK Handy Services. All rights reserved. | Licensed & Insured
              </p>
              <p className="text-xs mt-2">
                Serving Lima, Ohio and Allen County
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-400">
            <div>
              <p className="font-semibold text-white mb-1">Business Hours</p>
              <p>Mon - Fri: 7:00 AM - 6:00 PM</p>
              <p>Sat: 8:00 AM - 4:00 PM</p>
              <p>Sun: Emergency Service Available</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Service Area</p>
              <p>Lima, Ohio and surrounding areas</p>
              <p>Allen County service region</p>
              <p>Emergency 24/7 dispatch</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Certifications</p>
              <p>✓ BBB Accredited since 2023</p>
              <p>✓ Fully Licensed</p>
              <p>✓ Insured & Bonded</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-900 border-t border-slate-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p>
            24/7 Emergency Service Available • Licensed & Insured • Free Estimates • Serving Lima, Ohio
          </p>
        </div>
      </div>
    </footer>
  );
}
