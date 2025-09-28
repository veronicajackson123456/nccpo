'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0c2e57] text-white py-10 px-6 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Company Info */}
        <div>
          <h1 className="text-2xl font-bold text-yellow-400 mb-4">NCCPO</h1>
          <p className="text-sm text-gray-300">
            A multi-disciplined construction consultancy delivering top-quality services across the UK.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-yellow-400">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/consultancy">Consultancy Services</Link></li>
            <li><Link href="/building-works">Building Works</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:underline">
                Privacy Policy </Link></li>
                <li><Link href="/terms-and-conditions" className="hover:underline">
                Terms & Conditions</Link></li>
          </ul>
        </div>
    {/* Contact Info */}
<div>
          <h3 className="text-lg font-semibold mb-4 text-yellow-400">Contact Info</h3>
          <div className="bg-blue-800/20 p-4 rounded-lg backdrop-blur-sm">
            <div className="text-blue-100 space-y-1 text-sm">
              <p className="font-medium text-white">NCCPO LTD</p>
              <p>Tristan Marsh</p>
              <p>Trading As NCCPO</p>
              <p>197A KINGSTON ROAD</p>
              <p>EPSOM
              KTI9 0AB</p>
              <p className="pt-2">Company No: 16545602</p>
              <div className="flex items-center gap-2 pt-1">
                <Mail size={14} className="text-yellow-400" />
                <p>Tel: 07832 665449</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs text-gray-400">
        &copy; {new Date().getFullYear()} NCCPO. Company Number 16242818. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
