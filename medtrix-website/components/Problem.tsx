export default function Problem() {
  return (
    <section
      id="problem"
      className="py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="uppercase tracking-[0.3em] text-[#4D9A45] font-semibold">
            THE PROBLEM
          </span>

          <h2 className="text-5xl font-bold text-[#143C82] mt-5">
            Rehabilitation Needs Better Data
          </h2>

          <p className="mt-7 text-xl text-gray-600 leading-9 max-w-4xl mx-auto">

            Every year, millions of patients recovering from stroke,
            neurological disorders, musculoskeletal injuries and age-related
            conditions undergo rehabilitation. Despite advances in therapy,
            rehabilitation assessment still relies heavily on subjective
            clinical evaluation and intermittent measurements, making it
            difficult to objectively quantify recovery and personalize
            rehabilitation programs.

          </p>

        </div>

        {/* Statistics */}

        <div className="grid lg:grid-cols-2 gap-8 mt-20">

          <div className="rounded-3xl bg-[#143C82] text-white p-10 shadow-xl">

            <h3 className="text-6xl font-black">
              2.4 Billion+
            </h3>

            <p className="mt-5 text-xl leading-8">
              People worldwide could benefit from rehabilitation during
              their lifetime.
            </p>

          </div>

          <div className="rounded-3xl bg-[#4D9A45] text-white p-10 shadow-xl">

            <h3 className="text-6xl font-black">
              1.2 Million+
            </h3>

            <p className="mt-5 text-xl leading-8">
              Individuals in India require upper-limb rehabilitation
              annually.
            </p>

          </div>

        </div>

        {/* Assessment */}

        <div className="mt-24">

          <h3 className="text-4xl font-bold text-center text-[#143C82]">

            How Rehabilitation is Currently Assessed

          </h3>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">

            {/* Card 1 */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">

              <div className="flex justify-center text-6xl">
                📐
              </div>

              <h4 className="text-2xl font-bold text-center text-[#143C82] mt-6">
                Goniometer
              </h4>

              <p className="text-center text-[#4D9A45] font-semibold mt-2">
                Joint Range of Motion
              </p>

              <p className="text-gray-600 leading-8 mt-5">

                Measures finger and joint angles during scheduled
                clinical visits. Since measurements are taken only
                intermittently, continuous rehabilitation progress
                cannot be monitored.

              </p>

            </div>

            {/* Card 2 */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">

              <div className="flex justify-center text-6xl">
                ✋
              </div>

              <h4 className="text-2xl font-bold text-center text-[#143C82] mt-6">
                Grip Dynamometer
              </h4>

              <p className="text-center text-[#4D9A45] font-semibold mt-2">
                Grip Strength Measurement
              </p>

              <p className="text-gray-600 leading-8 mt-5">

                Quantifies maximum grip strength but does not capture
                finger-level motion, movement quality or functional
                rehabilitation performance.

              </p>

            </div>

            {/* Card 3 */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">

              <div className="flex justify-center text-6xl">
                👨‍⚕️
              </div>

              <h4 className="text-2xl font-bold text-center text-[#143C82] mt-6">
                Clinical Observation
              </h4>

              <p className="text-center text-[#4D9A45] font-semibold mt-2">
                Therapist Assessment
              </p>

              <p className="text-gray-600 leading-8 mt-5">

                Rehabilitation progress is visually assessed using
                therapist experience and clinical scoring systems,
                introducing subjectivity and inter-observer variability.

              </p>

            </div>

            {/* Card 4 */}

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100">

              <div className="flex justify-center text-6xl">
                📄
              </div>

              <h4 className="text-2xl font-bold text-center text-[#143C82] mt-6">
                Manual Documentation
              </h4>

              <p className="text-center text-[#4D9A45] font-semibold mt-2">
                Paper-Based Records
              </p>

              <p className="text-gray-600 leading-8 mt-5">

                Rehabilitation records are maintained manually,
                limiting long-term trend analysis, remote monitoring
                and evidence-based clinical decision making.

              </p>

            </div>

          </div>

        </div>        {/* Gap */}

        <div className="mt-24">

          <div className="rounded-3xl bg-[#FCECEC] border-l-8 border-red-500 p-10 shadow-lg">

            <h3 className="text-4xl font-bold text-red-700">
              The Gap
            </h3>

            <p className="mt-6 text-xl leading-9 text-gray-700">

              Existing rehabilitation tools provide only isolated
              measurements during scheduled clinical visits. They fail
              to continuously quantify hand movement, finger bending,
              functional recovery and rehabilitation progress,
              resulting in limited objective information for clinicians.

            </p>

          </div>

        </div>

        {/* Impact */}

        <div className="mt-16">

          <div className="rounded-3xl bg-[#EEF2FF] p-10 shadow-lg">

            <h3 className="text-4xl font-bold text-[#143C82]">
              Clinical Impact
            </h3>

            <div className="grid md:grid-cols-2 gap-8 mt-8">

              <ul className="space-y-5 text-lg text-gray-700">

                <li>✓ Limited insight into rehabilitation progress</li>

                <li>✓ Delayed clinical decision making</li>

                <li>✓ Difficulty personalizing therapy</li>

              </ul>

              <ul className="space-y-5 text-lg text-gray-700">

                <li>✓ Poor long-term recovery tracking</li>

                <li>✓ Reduced patient engagement</li>

                <li>✓ Lack of quantitative rehabilitation metrics</li>

              </ul>

            </div>

          </div>

        </div>

        {/* Unmet Need */}

        <div className="mt-20">

          <div className="rounded-3xl bg-[#4D9A45] text-white p-12 shadow-xl text-center">

            <p className="uppercase tracking-[0.35em] text-sm font-semibold opacity-90">
              Unmet Clinical Need
            </p>

            <h3 className="text-4xl font-bold mt-5">
              Objective & Quantitative Rehabilitation Monitoring
            </h3>

            <p className="mt-8 text-xl leading-9 max-w-5xl mx-auto">

              Healthcare providers require an intelligent wearable
              rehabilitation platform capable of continuously measuring
              finger movement, grip strength and functional recovery,
              while providing clinicians with objective,
              AI-driven insights for evidence-based rehabilitation.

            </p>

          </div>

        </div>

        {/* Transition */}

        <div className="text-center mt-20">

          <p className="text-2xl font-semibold text-[#143C82]">

            This unmet clinical need inspired the development of

          </p>

          <h2 className="mt-6 text-6xl font-black leading-none">

            <span className="text-[#184A90]">
              Reha
            </span>

            <span
              className="italic"
              style={{
                color:"#4D9A45",
                fontFamily:"Georgia, serif"
              }}
            >
              Sense
            </span>

          </h2>

        </div>

      </div>

    </section>
  );
}