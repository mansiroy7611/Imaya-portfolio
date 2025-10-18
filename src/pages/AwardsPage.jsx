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
                title: "Best Paper Presentation Award",
                organization: "Innosphere High School Research and Innovation Conference 2025",
                year: "2025",
                category: "Research Excellence",
                description: "Awarded for outstanding presentation of maternal and child health service utilization research at Anganwadi Centres in rural Tamil Nadu.",
                impact: "Presented cross-sectional study findings on 102 participants, highlighting critical gaps in behavior-dependent health services and barriers to ICDS effectiveness."
              },
              {
                title: "Leadership Excellence in Community Service",
                organization: "Imayam Charitable Trust",
                year: "2025",
                category: "Community Leadership",
                description: "Recognized for founding and leading Imayam Charitable Trust, establishing 270+ health camps and 22 cervical cancer vaccination drives.",
                impact: "Reached 5,000+ rural beneficiaries and partnered with 70 local primary health care centres across Tamil Nadu."
              },
              {
                title: "Environmental Conservation Leadership",
                organization: "One Tree Per Week Initiative",
                year: "2022-2024",
                category: "Environmental Impact",
                description: "Recognized for leading flagship reforestation project that planted 1,750+ native saplings in degraded soil regions of Pallapalayam.",
                impact: "Conducted comprehensive soil health assessments and introduced simulation-based growth planning for ecosystem recovery optimization."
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
