import Image from "next/image";

export default function CurrentStatus() {
  return (
    <section
      id="status"
      className="py-28 bg-gradient-to-b from-[#F8FBFF] to-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center max-w-4xl mx-auto">

          <span className="uppercase tracking-[0.30em] text-[#4D9A45] font-semibold">
            CURRENT STATUS
          </span>

          <h2 className="text-5xl font-bold text-[#143C82] mt-5">
            From Research to Reality
          </h2>

          <p className="mt-7 text-xl text-gray-600 leading-9">

            RehaSense has successfully progressed from research
            into a functional proof of concept. The technology
            demonstrates the feasibility of intelligent hand
            rehabilitation monitoring using wearable
            self-powered sensing technology.

          </p>

        </div>

        {/* Proof of Concept */}

        <div className="mt-20 bg-white rounded-3xl shadow-xl overflow-hidden">

          <div className="grid lg:grid-cols-2 items-center">

            <div>

              <Image
                src="/status/proof-of-concept.png"
                alt="Proof of Concept"
                width={900}
                height={650}
                className="w-full h-auto"
              />

            </div>

            <div className="p-12">

              <span className="uppercase tracking-[0.25em] text-[#4D9A45] font-semibold">
                PROOF OF CONCEPT
              </span>

              <h3 className="text-4xl font-bold text-[#143C82] mt-4">
                Functional Prototype Successfully Demonstrated
              </h3>

              <p className="mt-7 text-gray-600 leading-8">

                Laboratory validation confirms the feasibility
                of RehaSense for objective rehabilitation
                monitoring. The current prototype demonstrates
                continuous monitoring of finger movement and
                grip strength through wearable self-powered
                sensing.

              </p>

              <div className="mt-8 space-y-4">                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#EAF7EC] flex items-center justify-center">
                    <span className="text-[#4D9A45] font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">
                    Functional wearable rehabilitation glove developed
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#EAF7EC] flex items-center justify-center">
                    <span className="text-[#4D9A45] font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">
                    Continuous finger movement monitoring demonstrated
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#EAF7EC] flex items-center justify-center">
                    <span className="text-[#4D9A45] font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">
                    Grip strength monitoring successfully validated
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#EAF7EC] flex items-center justify-center">
                    <span className="text-[#4D9A45] font-bold">✓</span>
                  </div>
                  <span className="text-gray-700">
                    Ready for prototype optimization and next-stage development
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Scientific Validation */}

        <div className="mt-14 bg-[#143C82] rounded-3xl shadow-xl p-12 text-white">

          <span className="uppercase tracking-[0.25em] text-green-300 font-semibold">
            SCIENTIFIC VALIDATION
          </span>

          <h3 className="text-4xl font-bold mt-4">
            Peer-Reviewed Publication
          </h3>

          <p className="mt-7 text-blue-100 leading-8">

            The core technology behind RehaSense has been
            scientifically validated through publication in a
            peer-reviewed SCIE-indexed journal, providing a
            strong research foundation for future product
            development and clinical translation.

          </p>

          <div className="mt-10 bg-white/10 rounded-2xl p-8">

            <p className="uppercase tracking-[0.2em] text-sm text-green-300">
              Journal
            </p>

            <h4 className="text-2xl font-bold mt-3">
              Microelectronic Engineering
            </h4>

            <p className="text-blue-100 mt-2">
              Elsevier • SCIE Indexed
            </p>

            <p className="mt-6 uppercase tracking-[0.2em] text-sm text-green-300">
              DOI
            </p>

            <p className="font-semibold mt-2">
              10.1016/j.mee.2023.111992
            </p>

          </div>          <div className="mt-8 flex flex-wrap gap-5">

            <a
              href="https://doi.org/10.1016/j.mee.2023.111992"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-[#143C82] font-semibold hover:bg-gray-100 transition"
            >
              View Publication
            </a>

            <div className="inline-flex items-center px-8 py-4 rounded-xl bg-white/10 border border-white/10">

              <span className="text-green-300 font-semibold">
                Status:
              </span>

              <span className="ml-3">
                Published
              </span>

            </div>

          </div>

        </div>

        {/* Development Roadmap */}

        <div className="mt-20">

          <div className="text-center">

            <span className="uppercase tracking-[0.3em] text-[#4D9A45] font-semibold">
              WHAT'S NEXT
            </span>

            <h2 className="text-5xl font-bold text-[#143C82] mt-5">
              Development Roadmap
            </h2>

            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-9">

              Our focus is to transform the current proof of concept
              into a clinically validated and commercially deployable
              rehabilitation platform.

            </p>

          </div>

          <div className="grid md:grid-cols-5 gap-8 mt-14">

            {/* Research */}

            <div className="text-center">

              <div className="w-16 h-16 rounded-full bg-[#143C82] text-white flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>

              <h4 className="mt-5 font-bold text-[#143C82]">
                Research
              </h4>

              <p className="mt-2 text-[#4D9A45] font-semibold">
                Completed
              </p>

            </div>

            {/* Proof */}

            <div className="text-center">

              <div className="w-16 h-16 rounded-full bg-[#4D9A45] text-white flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>

              <h4 className="mt-5 font-bold text-[#143C82]">
                Proof of Concept
              </h4>

              <p className="mt-2 text-[#4D9A45] font-semibold">
                Completed
              </p>

            </div>

            {/* Prototype */}

            <div className="text-center">

              <div className="w-16 h-16 rounded-full bg-[#F59E0B] text-white flex items-center justify-center mx-auto text-xl font-bold">
                3
              </div>

              <h4 className="mt-5 font-bold text-[#143C82]">
                Prototype
                <br />
                Optimization
              </h4>

              <p className="mt-2 text-gray-600">
                Current Focus
              </p>

            </div>            {/* Clinical Validation */}

            <div className="text-center">

              <div className="w-16 h-16 rounded-full bg-slate-300 text-white flex items-center justify-center mx-auto text-xl font-bold">
                4
              </div>

              <h4 className="mt-5 font-bold text-[#143C82]">
                Clinical
                <br />
                Validation
              </h4>

              <p className="mt-2 text-gray-600">
                Next Phase
              </p>

            </div>

            {/* Commercialization */}

            <div className="text-center">

              <div className="w-16 h-16 rounded-full bg-slate-300 text-white flex items-center justify-center mx-auto text-xl font-bold">
                5
              </div>

              <h4 className="mt-5 font-bold text-[#143C82]">
                Commercialization
              </h4>

              <p className="mt-2 text-gray-600">
                Future Goal
              </p>

            </div>

          </div>

          {/* Bottom Note */}

          <div className="mt-16 rounded-3xl bg-[#F8FBFF] border border-slate-200 p-10 text-center">

            <h3 className="text-3xl font-bold text-[#143C82]">
              Building the Future of Intelligent Rehabilitation
            </h3>

            <p className="mt-6 text-lg text-gray-600 leading-8 max-w-4xl mx-auto">

              Medtrix Technologies is committed to advancing RehaSense
              from a validated proof of concept into a clinically
              deployable rehabilitation platform through continued
              product development, strategic collaborations, and
              clinical validation.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}