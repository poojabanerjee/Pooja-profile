export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-slate-500">
              Educator • Researcher • Innovator
            </p>

            <h1 className="text-5xl font-bold mt-3">
              Dr. Pooja Banerjee
            </h1>

            <p className="text-lg mt-4 text-slate-600">
              AI in Education Specialist, IB Educator, Researcher, and Digital Learning Leader.
            </p>

            <p className="mt-4 text-slate-600">
              Exploring machine learning, online gaming behavior, adolescent wellbeing, and ethical technology integration.
            </p>
          </div>

          <div className="rounded-3xl shadow-lg p-8 border bg-slate-50">
            <h2 className="text-2xl font-semibold mb-3">
              My Mission
            </h2>

            <p className="text-slate-600">
              Helping schools build future-ready classrooms through AI, digital citizenship, and human-centered innovation.
            </p>
          </div>
        </section>


        {/* About */}
        <section className="py-12">
          <h2 className="text-3xl font-bold">About Me</h2>

          <p className="mt-4 text-slate-600">
            I am an experienced Computer Science and Design educator with over 10 years of experience across IB, Cambridge, and higher education.
            My work focuses on curriculum innovation, AI integration, teacher development, and student digital wellbeing.
          </p>
        </section>


        {/* Research */}
        <section className="py-12">
          <h2 className="text-3xl font-bold">Research Focus</h2>

          <p className="mt-4 text-slate-600">
            My research explores AI-driven detection of gaming addiction, toxic online behavior, digital citizenship, and adolescent learning in technology-rich environments.
          </p>
        </section>


        {/* Certifications */}
        <section className="py-12">
          <h2 className="text-3xl font-bold">Professional Certifications</h2>

          <ul className="mt-4 text-slate-600 space-y-2">
            <li>• Microsoft Innovative Educator</li>
            <li>• IBDP Computer Science Certification</li>
            <li>• Google Analytics Certification</li>
            <li>• Cambridge IT Certification</li>
          </ul>
        </section>


        {/* Contact */}
        <section className="py-12 border-t">
          <h2 className="text-3xl font-bold">Let's Connect</h2>

          <p className="mt-4 text-slate-600">
            Email: poojabanerjee20@yahoo.com
          </p>

          <p className="text-slate-600">
            Mumbai, India
          </p>
        </section>

      </div>
    </div>
  );
}
