export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-r from-[#143C82] to-[#0f2d63] text-white"
    >
      <div className="max-w-6xl mx-auto px-8 text-center">

        <p className="uppercase tracking-[0.3em] text-green-300 font-semibold">
          Contact
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Let's Build the Future of Rehabilitation
        </h2>

        <p className="mt-8 text-xl text-gray-200 max-w-3xl mx-auto">
          We are actively looking for hospitals, clinicians, research
          collaborators, investors and strategic partners to accelerate
          intelligent rehabilitation technologies.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mt-12">

          <a
            href="mailto:info@medtrixtechnologies.com"
            className="bg-white text-[#143C82] px-8 py-4 rounded-xl font-bold"
          >
            Email Us
          </a>

          <a
            href="#"
            className="border-2 border-white px-8 py-4 rounded-xl font-bold"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}