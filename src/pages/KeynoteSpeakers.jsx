import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

// AMRIT-2026 keynote and invited speakers.
// To add a photo later, drop the file into public/speakers/ and set `image`
// to its path (e.g. "/speakers/minakshi-roy.jpg"). Speakers without an image
// show their initials instead.
const SPEAKERS = [
  {
    name: "Prof. Rajkumar Buyya",
    designation:
      "Director, Cloud Computing and Distributed Systems (CLOUDS) Lab",
    org: "The University of Melbourne, Australia",
    talk: "Quantum & Cloud Computing",
    mode: "Online",
    session: "23rd December",
    image: "/speakers/rkb.png",
  },
  {
    name: "Prof. Niladri Pratap Maity",
    designation: "Department of ECE",
    org: "Mizoram University, Aizawl",
    talk: "R&D in Semiconductor in NE India",
    mode: "Physical",
    session: "23rd December",
    image: "/speakers/Niladri.jpeg",
  },
  {
    name: "Dr. Alice Lacorte",
    designation: "NU-Lipa",
    org: "National University–Lipa, Philippines",
    talk: "AI and its impact in South East Asia",
    mode: "Online",
    session: "24th December",
    image: "/speakers/Alice.jpeg",
  },
  {
    name: "Dr. Hojjat Baghban",
    designation: "School of Computing",
    org: "University of Derby, United Kingdom",
    talk: "Research in Edge-AI",
    mode: "Online",
    session: "24th December",
    image: "/speakers/Hojjat.jpeg",
  },
  {
    name: "Mrs. Minakshi Roy",
    designation: "Department of Comp. Sc. & Engg., SMIT, Majitar",
    org: "Sikkim Manipal University, Sikkim",
    talk: "Data Science and Machine Learning",
    mode: "Physical",
    session: "23rd December, Post Lunch Session",
    image: "/speakers/Minakshi.jpeg",
  },
];

function initials(name) {
  return name
    .replace(/^(Prof\.|Dr\.|Mrs\.|Mr\.|Ms\.)\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .filter((ch) => /[A-Za-z]/.test(ch))
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function KeynoteSpeakers() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 tracking-tight">
            Keynote &amp; Invited Speakers
          </h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-5 rounded-full"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            AMRIT-2026 &middot; 23&ndash;24 December, 2026
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPEAKERS.map((speaker) => (
            <div
              key={speaker.name}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-100 flex flex-col sm:flex-row"
            >
              {/* Speaker Image */}
              <div className="sm:w-2/5 shrink-0 bg-gradient-to-br from-blue-600 to-indigo-600">
                {speaker.image ? (
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-64 sm:h-full object-cover object-top"
                  />
                ) : (
                  <div
                    className="w-full h-64 sm:h-full flex items-center justify-center text-white text-5xl font-bold tracking-wide"
                    aria-hidden="true"
                  >
                    {initials(speaker.name)}
                  </div>
                )}
              </div>

              {/* Speaker Details */}
              <div className="sm:w-3/5 p-6 flex flex-col">
                <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-2 tracking-tight">
                  {speaker.name}
                </h2>

                <div className="text-blue-700 font-medium mb-1.5">
                  {speaker.designation}
                </div>

                <div className="flex items-start mt-1 text-slate-600 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5 mt-0.5 shrink-0 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {speaker.org}
                </div>

                <div className="mt-5 bg-slate-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-slate-500 text-xs uppercase tracking-wide">
                    Title of Talk
                  </h3>
                  <p className="mt-1 text-slate-800 font-medium">{speaker.talk}</p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-medium ${
                      speaker.mode === "Online"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {speaker.mode}
                  </span>
                  <span className="text-slate-600">{speaker.session}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Call-to-Action */}
        <div className="text-center mt-16 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Interested in Attending?</h3>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Join us to hear these distinguished speakers and many more at our upcoming conference.
          </p>
          <Link to="/registration">
            <button className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300 shadow-sm hover:shadow-md">
              Register Now
            </button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
