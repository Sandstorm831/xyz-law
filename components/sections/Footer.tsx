import { FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
  return (
    <div
      id="contactus"
      className="w-full bg-[#0B3754] flex flex-col justify-center"
    >
      <div className="text-xl text-[#FDC384] w-full flex justify-center font-bold mt-5">
        Contact Us
      </div>
      <a
        className="text-xl text-[#e4b077] w-full flex justify-center font-mono mt-2"
        href="mailto:contact@nobody-xyz.com"
      >
        contact@nobody-xyz.com
      </a>
      <a
        className="text-xl text-[#e4b077] w-full flex justify-center mt-1"
        href=""
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedinIn />
      </a>
      <div className="text-4xl text-[#e4b077] w-full flex justify-center mt-5 mb-5 font-sans">
        XYZ Law
      </div>
      <div className="text-sm font-sans flex justify-center text-[#FDC384] mb-2">
        © 2025 XYZ Law. All rights reserved.
      </div>
    </div>
  );
}
