import React from "react";
import { CiTwitter } from "react-icons/ci";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";

const Footer = () => {
  return (
    <div className="bg-linear-to-r from-[#0b1a3a] to-[#0a1f4d] text-white px-10 pt-16 pb-8">
      {/* top section */}
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* left */}
        <div className="max-w-sm">
          <h2 className="text-xl font-bold mb-4">SYZY</h2>

          <p className="text-gray-300 text-sm leading-relaxed">
            Architecting the future of AI and cloud infrastructure for the next
            generation of global enterprises.
          </p>

          <div className="mt-6 text-sm text-gray-400">
            <p>100 Innovation Drive, San Francisco, CA</p>
            <p>+1 (800) 555-SYZY</p>
            <p>contact@syzy.tech</p>
          </div>

          {/* social icons */}
          <div className="flex gap-4 mt-6">
            <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
              <CiTwitter size={16} />
            </div>
            <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
              <FaLinkedinIn size={16} />
            </div>
            <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
              <FaGithub size={16} />
            </div>
            <div className="p-2 bg-white/10 rounded-full hover:bg-white/20 cursor-pointer">
              <CiYoutube size={16} />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-10">
          {/* column */}
          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>AI Integration</li>
              <li>Cloud Migration</li>
              <li>Custom Software</li>
              <li>Data Engineering</li>
              <li>Security Ops</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Home</li>
              <li>About Us</li>
              <li>Careers</li>
              <li>Leadership</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
              <li>Security</li>
              <li>Compliance</li>
            </ul>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2026 SYZY Technologies Inc. All rights reserved.</p>

        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <span className="w-2 h-2 bg-green-400 rounded-full"></span>
          <span>All systems operational</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
