import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-800">
              Shubh Physiotherapy Healthcare Center
            </h1>
            <p className="text-sm text-gray-600">
              Sachiwalya Colony, Lane No. 9, Jaipur-15
            </p>
          </div>
          <Link href="/register" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Book Appointment
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Expert Physiotherapy Care at Your Doorstep
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          In-Clinic • Tele-Consultation • Home Visits • Written Treatment Protocols
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { title: 'Consultation & Assessment', desc: 'Detailed evaluation by qualified practitioners' },
            { title: 'Treatment & Rehabilitation', desc: 'Evidence-based physiotherapy protocols' },
            { title: 'Tele-Physiotherapy', desc: 'Remote consultations & written protocols' },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-bold text-lg text-blue-800 mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <Link href="/register" className="inline-block mt-12 bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700">
          Start Your Treatment Journey →
        </Link>
      </section>

      {/* Practitioners Section */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-center mb-8">Our Qualified Practitioners</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Yeh data database se aayega */}
            <div className="border p-4 rounded-lg">
              <p className="font-semibold">Dr. [Name]</p>
              <p className="text-sm text-gray-600">BPT, MPT</p>
              <p className="text-xs text-gray-500">Reg. No: XXXX | IAP Registered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Compliance */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm">
          <p>© 2026 Shubh Physiotherapy Healthcare Center, Jaipur</p>
          <p className="mt-2 text-gray-400">
            Compliant with DPDP Act 2023 | DISHA Guidelines | IAP Standards
          </p>
        </div>
      </footer>
    </main>
  );
}
