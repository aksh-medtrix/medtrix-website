export default function Footer() {
  return (
    <footer className="bg-[#091b40] text-gray-300 py-12">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-3 gap-10">

          <div>

            <h3 className="text-3xl font-bold text-white">
              Medtrix Technologies
            </h3>

            <p className="text-green-400 tracking-[0.3em] text-sm mt-2">
              PRIVATE LIMITED
            </p>

            <p className="mt-6 leading-7">
              Advancing Healthcare through Intelligent Wearables.
            </p>

          </div>

          <div>

            <h4 className="text-xl font-bold text-white mb-5">
              Product
            </h4>

            <p>RehaSense</p>

            <p className="mt-2">
              AI-Powered Hand Rehabilitation Monitoring Platform
            </p>

          </div>

          <div>

            <h4 className="text-xl font-bold text-white mb-5">
              Contact
            </h4>

            <p>Patiala, Punjab, India</p>

            <p className="mt-2">
              medtrixtechnologies@gmail.com
            </p>

          </div>

        </div>

        <hr className="my-10 border-gray-700" />

        <div className="flex justify-between flex-wrap gap-5">

          <p>
            © 2026 Medtrix Technologies Private Limited.
          </p>

          <p>
            Research • Innovation • Healthcare
          </p>

        </div>

      </div>

    </footer>
  );
}