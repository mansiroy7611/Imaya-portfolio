import { useEffect, useRef } from 'react'
import FloatingFlowers from '../components/FloatingFlowers.jsx'

const LORPage = () => {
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
      {/* Letters of Recommendation */}
      <section ref={setSectionRef('lor')} className="py-16 opacity-0 relative overflow-hidden bg-pink-50">
        <FloatingFlowers count={20} section="lor" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Letters of Recommendation</h2>
          <div className="space-y-8">
            {[
              {
                author: "Dr. K.S. Maheshwari",
                title: "Chief Medical Officer",
                organization: "Annai Hospital",
                relationship: "Endorser — Clinical Leadership",
                excerpt: "Recognizes leadership in maternal and mental health initiatives.",
                date: "2023"
              },
              {
                author: "Mr. Gowrishankar",
                title: "Assistant Professor & NSS Programme Officer",
                organization: "RVS College of Engineering and Technology",
                relationship: "Endorser — Environmental Research",
                excerpt: "Highlights field research integrating environmental sustainability, estrogen simulation studies, and large-scale plantation strategies under the One Tree Per Week project.",
                date: "2024"
              },
              {
                author: "Kavi Jayavarthanavelu",
                title: "Co-Founder",
                organization: "EOS Initiative",
                relationship: "Endorser — Applied Health Innovation",
                excerpt: "Commends authorship of AI-health research guides and creation of internal tools improving access and efficiency in digital healthcare systems.",
                date: "2025"
              },
              {
                author: "Mrs. Mythili Nandakumar",
                title: "Vice President – Academy and Operations",
                organization: "EKAM Foundation",
                relationship: "Endorser — Maternal Health Technology",
                excerpt: "Highlights leadership in developing the MaaSuvidha app to enhance pre- and postnatal healthcare delivery and empower rural women through accessible digital support systems.",
                date: "2025"
              },
              {
                author: "Programme Coordinators",
                title: "Internship Supervisor",
                organization: "Tribes for Good & Kshamata",
                relationship: "Endorsers — Community Wellness",
                excerpt: "Acknowledges leadership in community outreach, fundraising for underprivileged groups, and designing Poetic Therapy sessions promoting emotional healing.",
                date: "2024"
              }
            ].map((letter, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-pink-600 mb-2">{letter.author}</h3>
                      <p className="text-lg text-gray-600">{letter.title}</p>
                      <p className="text-gray-500">{letter.organization}</p>
                    </div>
                    <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium mt-4 md:mt-0">
                      {letter.relationship}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed italic">"{letter.excerpt}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default LORPage
