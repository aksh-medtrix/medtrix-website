import Image from "next/image";

export default function Founder() {
  return (
    <section
      id="team"
      className="py-28 bg-gradient-to-b from-white to-[#F8FBFF]"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center max-w-4xl mx-auto">

          <span className="uppercase tracking-[0.30em] text-[#4D9A45] font-semibold">
            FOUNDER
          </span>

          <h2 className="text-5xl font-bold text-[#143C82] mt-5">
            Leading Innovation in Intelligent Healthcare
          </h2>

          <p className="mt-7 text-xl text-gray-600 leading-9">

            Medtrix Technologies is founded with the vision of translating
            cutting-edge biomedical engineering research into intelligent,
            accessible and clinically impactful healthcare technologies.

          </p>

        </div>

        {/* Founder Card */}

        <div className="mt-20 bg-white rounded-3xl shadow-xl overflow-hidden">

          <div className="grid lg:grid-cols-3">

            {/* LEFT */}

            <div className="bg-[#F8FBFF] border-r border-slate-100 p-10 text-center">

              <Image
                src="/images/founder.jpg"
                alt="Dr. Akshpreet Kaur"
                width={220}
                height={280}
                priority
                className="mx-auto rounded-2xl shadow-xl object-cover"
              />

              <h3 className="mt-8 text-3xl font-bold text-[#143C82]">

                Dr. Akshpreet Kaur

              </h3>

              <p className="mt-2 text-xl font-semibold text-[#4D9A45]">

                Founder & CEO

              </p>

              <p className="text-gray-600 mt-2">

                Medtrix Technologies Pvt. Ltd.

              </p>

              <div className="border-t mt-8 pt-8 space-y-6 text-left">

                <div>

                  <p className="font-semibold text-[#143C82]">
                    Visvesvaraya Postdoctoral Fellow
                  </p>

                  <p className="text-sm text-gray-500">
                    MeitY, Government of India
                  </p>

                </div>

                <div>

                  <p className="font-semibold text-[#143C82]">
                    Ph.D. Electrical & Electronics Engineering
                  </p>

                  <p className="text-sm text-gray-500">
                    Panjab University, Chandigarh
                  </p>

                </div>

                <div>

                  <p className="font-semibold text-[#143C82]">
                    DST INSPIRE Fellow
                  </p>

                  <p className="text-sm text-gray-500">
                    During Doctoral Research
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="lg:col-span-2 p-12">

              <h3 className="text-4xl font-bold text-[#143C82]">

                Researcher • Engineer • Entrepreneur

              </h3>

              <p className="mt-8 text-lg leading-9 text-gray-600">

                Dr. Akshpreet Kaur is a biomedical engineering researcher,
                innovator and entrepreneur dedicated to advancing
                self-powered wearable healthcare technologies. Her work
                focuses on wearable sensing, biomedical instrumentation,
                rehabilitation engineering, energy harvesting and the
                translation of academic research into clinically relevant
                medical technologies through interdisciplinary research,
                international collaboration and innovation.

              </p>

              {/* Research Metrics */}

              <div className="grid md:grid-cols-3 gap-6 mt-12">                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-4xl font-black text-[#143C82]">
                    8+
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    Journal Publications
                  </p>

                </div>

                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-4xl font-black text-[#143C82]">
                    155+
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    Google Scholar Citations
                  </p>

                </div>

                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-4xl font-black text-[#143C82]">
                    8
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    H-index
                  </p>

                </div>

                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-4xl font-black text-[#143C82]">
                    2
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    Book Chapters
                  </p>

                </div>

                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-4xl font-black text-[#143C82]">
                    25.8
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    Cumulative Impact Factor
                  </p>

                </div>

                <div className="bg-[#F8FBFF] rounded-2xl p-6 text-center">

                  <h4 className="text-2xl font-black text-[#143C82]">
                    Global
                  </h4>

                  <p className="mt-3 text-gray-600 font-medium">
                    Research Collaborations
                  </p>

                </div>

              </div>

              {/* Awards */}

              <div className="mt-16">

                <h4 className="text-3xl font-bold text-[#143C82]">
                  Awards & Recognition
                </h4>

                <div className="grid md:grid-cols-2 gap-5 mt-8">

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      International Travel Award
                    </h5>

                    <p className="text-gray-600 mt-2">
                      International Workshop of Advanced Materials (IWAM), UAE (2025)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Best Poster Award
                    </h5>

                    <p className="text-gray-600 mt-2">
                      Engineered Materials for Sustainable Development (EMSD), PEC Chandigarh (2024)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Best Poster Award
                    </h5>

                    <p className="text-gray-600 mt-2">
                      Young Scientist Conference, India International Science Festival (Government of India)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Best Poster Award
                    </h5>

                    <p className="text-gray-600 mt-2">
                      ICTN-KLC, IIT Madras (2023)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      First Prize
                    </h5>

                    <p className="text-gray-600 mt-2">
                      Student Innovation Festival, India International Science Festival (2023)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Gold Medal
                    </h5>

                    <p className="text-gray-600 mt-2">
                      Master of Engineering, Panjab University
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Best Poster Award
                    </h5>

                    <p className="text-gray-600 mt-2">
                      ICNETS, VIT Chennai (2017)
                    </p>

                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

                    <h5 className="font-semibold text-[#143C82]">
                      Second Prize
                    </h5>

                    <p className="text-gray-600 mt-2">
                      Anveshan Student Research Convention, Panjab University (2016)
                    </p>

                  </div>

                </div>

              </div>              {/* International Research Engagements */}

              <div className="mt-16">

                <h4 className="text-3xl font-bold text-[#143C82]">
                  International Research Engagements
                </h4>

                <p className="mt-4 text-gray-600 leading-8">

                  Research dissemination, international collaborations and
                  invited presentations at globally recognized universities
                  and conferences have strengthened the scientific foundation
                  of Medtrix Technologies and accelerated the translation of
                  research into healthcare innovation.

                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-8">

                  {/* Oxford */}

                  <div className="bg-[#F8FBFF] border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                    <div className="w-12 h-12 rounded-full bg-[#143C82] text-white flex items-center justify-center font-bold text-lg">
                      O
                    </div>

                    <h5 className="mt-5 text-2xl font-bold text-[#143C82]">
                      University of Oxford
                    </h5>

                    <p className="mt-3 text-gray-600 leading-7">

                      Delivered an invited oral presentation on
                      Triboelectric Nanogenerators for Sports
                      Wearables during the Podium Institute
                      Conference on Sports Medicine &
                      Technology (2024).

                    </p>

                  </div>

                  {/* Cambridge */}

                  <div className="bg-[#F8FBFF] border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                    <div className="w-12 h-12 rounded-full bg-[#4D9A45] text-white flex items-center justify-center font-bold text-lg">
                      C
                    </div>

                    <h5 className="mt-5 text-2xl font-bold text-[#143C82]">
                      University of Cambridge
                    </h5>

                    <p className="mt-3 text-gray-600 leading-7">

                      Presented innovation pitch and research
                      poster at the Cambridge Wearable
                      Innovation Forum, showcasing next-generation
                      wearable healthcare technologies (2025).

                    </p>

                  </div>

                  {/* Nottingham */}

                  <div className="bg-[#F8FBFF] border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                    <div className="w-12 h-12 rounded-full bg-[#143C82] text-white flex items-center justify-center font-bold text-lg">
                      N
                    </div>

                    <h5 className="mt-5 text-2xl font-bold text-[#143C82]">
                      Nottingham Trent University
                    </h5>

                    <p className="mt-3 text-gray-600 leading-7">

                      Visiting Exchange Researcher under the
                      UKIERI–SPARC Programme, contributing to
                      international collaborative research on
                      wearable biomedical technologies (2024).

                    </p>

                  </div>

                  {/* Edinburgh */}

                  <div className="bg-[#F8FBFF] border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition">

                    <div className="w-12 h-12 rounded-full bg-[#4D9A45] text-white flex items-center justify-center font-bold text-lg">
                      E
                    </div>

                    <h5 className="mt-5 text-2xl font-bold text-[#143C82]">
                      Edinburgh Napier University
                    </h5>

                    <p className="mt-3 text-gray-600 leading-7">

                      Delivered an invited research talk on
                      wearable and implantable triboelectric
                      nanogenerators in collaboration with
                      international researchers (2024).

                    </p>

                  </div>

                </div>

              </div>

              {/* Professional Profiles */}

              <div className="mt-16">

                <h4 className="text-3xl font-bold text-[#143C82]">
                  Professional Profiles
                </h4>

                <div className="flex flex-wrap gap-5 mt-8">

                  <a
                    href="https://scholar.google.com/citations?user=dQqEg0EAAAAJ&hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-xl bg-[#143C82] text-white font-semibold hover:bg-[#0F2F69] transition"
                  >
                    Google Scholar
                  </a>

                  <a
                    href="https://www.linkedin.com/in/akshpreetkaur93/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-xl border-2 border-[#143C82] text-[#143C82] font-semibold hover:bg-[#143C82] hover:text-white transition"
                  >
                    LinkedIn
                  </a>

                  <a
                    href="https://x.com/Akshpre22163297"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-4 rounded-xl border-2 border-[#4D9A45] text-[#4D9A45] font-semibold hover:bg-[#4D9A45] hover:text-white transition"
                  >
                    X (Twitter)
                  </a>

                  <a
                    href="mailto:akshpreetkaur794@gmail.com"
                    className="px-7 py-4 rounded-xl bg-gray-100 text-[#143C82] font-semibold hover:bg-gray-200 transition"
                  >
                    Email
                  </a>

                </div>

              </div>              {/* Founder Vision */}

              <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#143C82] to-[#1D4F9A] p-10 text-white">

                <h4 className="text-3xl font-bold">
                  Vision
                </h4>

                <p className="mt-6 text-lg leading-9 text-blue-100">

                  "Medtrix Technologies was founded with a vision to bridge
                  the gap between academic research and real-world healthcare.
                  By integrating intelligent wearable systems, self-powered
                  sensing technologies and artificial intelligence, we aim to
                  develop accessible, clinically impactful solutions that
                  transform rehabilitation and improve patient outcomes."

                </p>

                <div className="mt-8 border-t border-white/20 pt-6">

                  <p className="text-xl font-semibold">
                    Dr. Akshpreet Kaur
                  </p>

                  <p className="text-blue-200 mt-1">
                    Founder & CEO, Medtrix Technologies Pvt. Ltd.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}