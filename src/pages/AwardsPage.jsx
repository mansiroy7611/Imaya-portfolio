import { useEffect, useRef } from 'react'
import FloatingFlowers from '../components/FloatingFlowers.jsx'

const AwardsPage = () => {
  const sectionsRef = useRef({})

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up')
        }
      })
    }, observerOptions)

    // Observe all sections
    Object.values(sectionsRef.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const setSectionRef = (id) => (ref) => {
    sectionsRef.current[id] = ref
  }

  return (
    <div className="min-h-screen">
      {/* Awards Section */}
      <section ref={setSectionRef('awards')} className="py-16 opacity-0 relative overflow-hidden bg-pink-50">
        <FloatingFlowers count={18} section="awards" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Awards & Honors</h2>
          <div className="space-y-8">
            {[
              {
                title: "Leadership Excellence in Community Service",
                organization: "Imayam Charitable Trust",
                year: "2025",
                category: "Community Leadership",
                description: "Recognized for founding and leading the trust; organized 270+ health camps and 22 cervical cancer vaccination drives.",
                impact: "Benefited 5,000+ rural residents through direct services and partnerships with local health centres."
              },
              {
                title: "Environmental Conservation Leadership",
                organization: "One Tree Per Week Initiative",
                year: "2022–2024",
                category: "Environmental Impact",
                description: "Led reforestation efforts that planted 1,750+ native saplings and coordinated volunteer planting events across degraded lands.",
                impact: "Performed soil health assessments and implemented planting strategies to optimize ecosystem recovery."
              },
              {
                title: "Social Science Research Award — 2nd Place",
                organization: "InnoSphere & Sigma Xi (InnoSphere 2025)",
                year: "Sep 2025",
                category: "Research Recognition",
                description: "Received 2nd Prize for an outstanding research presentation in Social Science at InnoSphere 2025, an international platform for high school research.",
                impact: "Work showcased innovative methodology and contributed to interdisciplinary discussion among international student researchers."
              },
              {
                title: "Award for Academic Excellence — IBDP (42/45)",
                organization: "The Indian Public School",
                year: "Jan 2025",
                category: "Academic",
                description: "Scored 42/45 in the IBDP, ranked 2 out of 60 in the cohort.",
                impact: "Recognized as a top academic performer in a rigorous international curriculum."
              },
              {
                title: "Star Achiever Award — IGCSE (Top 4/200)",
                organization: "The Indian Public School",
                year: "Jan 2022",
                category: "Academic",
                description: "Awarded Star Achiever for ranking among the top 4 out of 200 students in the IGCSE examinations.",
                impact: "Acknowledged strong subject mastery and consistent academic performance at the secondary level."
              },
              {
                title: "Model United Nations & Debate Awards",
                organization: "SIMUN & IMUN Conferences",
                year: "2022–2024",
                category: "Public Speaking / Diplomacy",
                description: "Multiple recognitions including Delegate Award (WHO Committee, SIMUN 2022 & 2023), Vice Chair Award (WHO Committee, 2024), IMUN Online 2nd Best Delegate (Conference 197.0) and Outstanding Delegate (Conference 196.0).",
                impact: "Developed negotiation, public speaking and research skills across regional and international MUN platforms."
              },
              {
                title: "Science Olympiad Foundation Awards",
                organization: "SOF (IGKO / NSO / IMO / ISO)",
                year: "Multiple",
                category: "STEM Competitions",
                description: "Honours include IGKO Gold (International Rank 8, Zonal 2, State 1), Science Olympiad Silver (Zonal 2, Class 1), NSO Silver (State Rank 2 of ~40,000), IMO Silver (Zonal 2) and ISO Class Rank 1.",
                impact: "Consistent high performance in national and international STEM olympiads across multiple years."
              },
              {
                title: "SilverZone Olympiad Foundation Awards",
                organization: "SilverZone",
                year: "Multiple",
                category: "Academic Competitions",
                description: "Achievements include Smart Kid GK Olympiad (State & Class Rank 1), IOEL (State Ranks 5 & 9 across levels), ISO (State Rank 11) and ISSO (State Rank 25, qualified for Level 2).",
                impact: "Demonstrated broad excellence in general knowledge, English, science and social studies Olympiads."
              },
              {
                title: "India Science Quiz — 2nd Rank",
                organization: "Vigyan Prasar & MyGov",
                year: "2023",
                category: "National Quiz",
                description: "Ranked 2nd among ~5,000 participants in the India Science Quiz, a nationwide competition promoting science knowledge and innovation.",
                impact: "Recognized for strong breadth of scientific knowledge at a national level."
              },
              {
                title: "Service Excellence Award",
                organization: "Annai Hospital, Coimbatore",
                year: "2023–2024",
                category: "Healthcare Service",
                description: "Awarded for leading intern coordination and supporting care for 30+ postpartum patients, including conducting mental health screenings and follow-up care.",
                impact: "Improved patient support and intern workflow in postpartum care settings."
              }
            ].map((award, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300 border-l-4 border-pink-500">
                <div className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🏆</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-pink-600 mb-2">{award.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {award.organization}
                        </span>
                        <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">
                          {award.year}
                        </span>
                        <span className="bg-pink-200 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">
                          {award.category}
                        </span>
                      </div>
                      <p className="text-lg text-gray-700 mb-4 leading-relaxed">{award.description}</p>
                      <div className="bg-pink-50 p-4 rounded-xl">
                        <h4 className="font-semibold text-pink-600 mb-2">Impact:</h4>
                        <p className="text-gray-700">{award.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AwardsPage
