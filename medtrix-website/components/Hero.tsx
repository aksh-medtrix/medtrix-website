"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FBFF] to-[#EEF5FF] pt-24"
    >
      {/* Background Glow */}

      <div className="absolute -left-40 top-20 w-[500px] h-[500px] rounded-full bg-blue-100 blur-3xl opacity-40"></div>

      <div className="absolute right-0 bottom-0 w-[450px] h-[450px] rounded-full bg-[#EAF7EC] blur-3xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh]">

          {/* LEFT */}

          <div>

            <p className="uppercase tracking-[0.32em] text-[#143C82] font-semibold text-sm">
              ADVANCING HEALTHCARE THROUGH INTELLIGENT WEARABLES
            </p>

            <p className="mt-8 text-lg text-gray-500 font-medium">
              Presents
            </p>

            <h1 className="mt-2 leading-none">

              <span className="text-[#143C82] text-7xl font-black">
                Reha
              </span>

              <span
                className="text-7xl font-black italic"
                style={{
                  color:"#4D9A45",
                  fontFamily:"Georgia, serif"
                }}
              >
                Sense
              </span>

            </h1>

            <h2 className="mt-8 text-4xl font-bold leading-tight text-[#143C82]">

              AI-Enabled Self-Powered
              <br />
              Rehabilitation Platform

            </h2>

            <p className="mt-8 text-xl leading-9 text-gray-600 max-w-xl">

              RehaSense is an intelligent wearable rehabilitation platform
              integrating self-powered sensing and AI-driven analytics
              for objective hand function assessment and
              rehabilitation monitoring.

            </p>

            <div className="flex gap-5 mt-10">

              <a
                href="#solution"
                className="px-8 py-4 rounded-xl bg-[#143C82] text-white font-semibold hover:bg-[#0F2F69] transition"
              >
                Explore RehaSense
              </a>

              <a
                href="#contact"
                className="px-8 py-4 rounded-xl border-2 border-[#143C82] text-[#143C82] font-semibold hover:bg-[#143C82] hover:text-white transition"
              >
                Contact Us
              </a>

            </div>

            {/* Feature Cards */}

            <div className="grid grid-cols-2 gap-5 mt-14">

              <div className="bg-white rounded-2xl shadow-lg p-5">

                <h3 className="font-bold text-[#143C82]">
                  Self Powered
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Battery-free sensing platform
                </p>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-5">

                <h3 className="font-bold text-[#143C82]">
                  Artificial Intelligence
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Intelligent rehabilitation analytics
                </p>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-5">

                <h3 className="font-bold text-[#143C82]">
                  Peer Reviewed
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  SCIE Indexed Publication
                </p>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-5">

                <h3 className="font-bold text-[#143C82]">
                  Proof of Concept
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  Laboratory validated prototype
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 scale-110 rounded-full bg-[#DCEAFF] blur-xl opacity-70"></div>

              <div
                className="
                relative
                w-[470px]
                h-[470px]
                rounded-full
                bg-white
                border-[10px]
                border-[#D9E8FF]
                shadow-2xl
                flex
                items-center
                justify-center
                overflow-hidden
                "
              >

                <Image
                  src="/images/glove.png"
                  alt="RehaSense Smart Glove"
                  width={360}
                  height={500}
                  priority
                  style={{
                    width:"auto",
                    height:"auto",
                    maxHeight:"390px"
                  }}
                />

              </div>

            </div>

          </div>

        </div>        {/* Bottom Statistics */}

        <div className="pb-24">

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">

            <div className="grid grid-cols-2 lg:grid-cols-4">

              <div className="text-center p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-100">

                <h3 className="text-5xl font-black text-[#143C82]">
                  5
                </h3>

                <p className="mt-3 text-gray-600 font-medium">
                  Integrated TENG Sensors
                </p>

              </div>

              <div className="text-center p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-100">

                <h3 className="text-5xl font-black text-[#143C82]">
                  AI
                </h3>

                <p className="mt-3 text-gray-600 font-medium">
                  Intelligent Analytics
                </p>

              </div>

              <div className="text-center p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-100">

                <h3 className="text-5xl font-black text-[#143C82]">
                  SCIE
                </h3>

                <p className="mt-3 text-gray-600 font-medium">
                  Indexed Publication
                </p>

              </div>

              <div className="text-center p-8 lg:p-10">

                <h3 className="text-5xl font-black text-[#143C82]">
                  PoC
                </h3>

                <p className="mt-3 text-gray-600 font-medium">
                  Validated Prototype
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Wave Divider */}

      <svg
        className="block w-full"
        viewBox="0 0 1440 140"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#ffffff"
          d="M0,64L80,74C160,85,320,107,480,101C640,96,800,64,960,58C1120,53,1280,75,1360,85L1440,96L1440,160L1360,160C1280,160,1120,160,960,160C800,160,640,160,480,160C320,160,160,160,80,160L0,160Z"
        />
      </svg>

    </section>
  );
}