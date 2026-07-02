"use client";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">

      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">

        {/* Brand */}

        <a
          href="#home"
          className="text-4xl font-bold tracking-tight"
        >
          <span className="text-[#143C82]">
            Medtrix
          </span>

          <span className="text-slate-500 font-normal">
            {" "}Technologies
          </span>
        </a>

        {/* Menu */}

        <nav className="hidden lg:flex items-center gap-9 text-[17px] font-medium">

          <a href="#problem" className="text-slate-700 hover:text-[#143C82] transition">
            Problem
          </a>

          <a href="#solution" className="text-slate-700 hover:text-[#143C82] transition">
            Solution
          </a>

          <a href="#status" className="text-slate-700 hover:text-[#143C82] transition">
            Validation
          </a>

          <a href="#team" className="text-slate-700 hover:text-[#143C82] transition">
            Founder
          </a>

          <a href="#contact" className="text-slate-700 hover:text-[#143C82] transition">
            Contact
          </a>

        </nav>

        {/* Button */}

        <a
          href="#contact"
          className="bg-[#143C82] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#0E2F6E] transition"
        >
          Contact Us
        </a>

      </div>

    </header>
  );
}