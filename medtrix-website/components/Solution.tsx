export default function Solution() {
  return (
    <section
      id="solution"
      className="py-24 bg-gradient-to-b from-[#f8fbff] to-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <span className="uppercase tracking-[0.3em] text-[#58B947] font-semibold">
            Our Solution
          </span>

          <h2 className="text-5xl font-bold text-[#143C82] mt-4">
            Introducing RehaSense
          </h2>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-6">
            A next-generation rehabilitation platform combining wearable sensing,
            AI-powered analytics and cloud-based clinical monitoring to transform
            subjective rehabilitation into objective recovery insights.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {/* Card 1 */}

          <div className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-2 transition">

            <div className="w-20 h-20 rounded-full bg-[#143C82] text-white flex items-center justify-center text-4xl">
              🧤
            </div>

            <h3 className="text-2xl font-bold text-[#143C82] mt-8">
              Smart Rehabilitation Glove
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              Flexible wearable glove integrating multiple triboelectric sensors
              to continuously monitor finger movement, bending angles and grip
              strength during rehabilitation.
            </p>

          </div>

          {/* Card 2 */}

          <div className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-2 transition">

            <div className="w-20 h-20 rounded-full bg-[#58B947] text-white flex items-center justify-center text-4xl">
              🧠
            </div>

            <h3 className="text-2xl font-bold text-[#143C82] mt-8">
              AI-Powered Analytics
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              Advanced algorithms transform rehabilitation exercises into
              quantitative recovery metrics, enabling objective progress tracking
              and intelligent recovery assessment.
            </p>

          </div>

          {/* Card 3 */}

          <div className="bg-white rounded-3xl shadow-xl p-10 hover:-translate-y-2 transition">

            <div className="w-20 h-20 rounded-full bg-[#143C82] text-white flex items-center justify-center text-4xl">
              📊
            </div>

            <h3 className="text-2xl font-bold text-[#143C82] mt-8">
              Clinical Dashboard
            </h3>

            <p className="text-gray-600 leading-8 mt-5">
              Secure cloud-based dashboard for therapists and clinicians to
              visualize rehabilitation trends, generate reports and remotely
              monitor patient recovery over time.
            </p>

          </div>

        </div>

        {/* Features */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          <div className="rounded-2xl bg-[#143C82] text-white p-8 text-center">
            <h4 className="text-xl font-bold">
              Finger-Level Analytics
            </h4>
          </div>

          <div className="rounded-2xl bg-[#58B947] text-white p-8 text-center">
            <h4 className="text-xl font-bold">
              AI Recovery Insights
            </h4>
          </div>

          <div className="rounded-2xl bg-[#143C82] text-white p-8 text-center">
            <h4 className="text-xl font-bold">
              Quantitative Monitoring
            </h4>
          </div>

          <div className="rounded-2xl bg-[#58B947] text-white p-8 text-center">
            <h4 className="text-xl font-bold">
              Self-Powered Wearable
            </h4>
          </div>

        </div>

      </div>
    </section>
  );
}