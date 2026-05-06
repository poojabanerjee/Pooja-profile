export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-slate-500 mb-3">
              Educator • Researcher • AI in Education
            </p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Dr. Pooja Banerjee
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              IB Educator, Computer Science Specialist, Researcher, and Digital Learning Leader passionate about AI, student wellbeing, and future-ready education.
            </p>
            <div className="mt-8 flex gap-4">
              <button className="px-6 py-3 rounded-2xl bg-slate-900 text-white shadow-md">
                View Research
              </button>
              <button className="px-6 py-3 rounded-2xl border bg-white">
                Contact Me
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 border">
            <h2 className="text-2xl font-semibold mb-4">My Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              Empowering learners and educators through ethical AI integration, digital citizenship, and innovative teaching practices.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        {[
          'Research & Publications',
          'Classroom Innovation',
          'Teacher Development'
        ].map((item) => (
          <div key={item} className="bg-white p-6 rounded-3xl shadow-sm border">
            <h3 className="text-xl font-semibold">{item}</h3>
            <p className="mt-3 text-slate-600">
              Building impact through academic research, pedagogy, and digital transformation.
            </p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-sm border p-8">
          <h2 className="text-3xl font-bold mb-4">Research Focus</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            My research explores machine learning, online gaming behavior, toxic online interactions, digital wellbeing, and adolescent learning in technology-rich environments.
          </p>
        </div>
      </section>
    </div>
  );
}
