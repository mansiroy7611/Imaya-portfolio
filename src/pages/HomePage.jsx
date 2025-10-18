import { useEffect, useRef } from 'react'
import FloatingFlowers from '../components/FloatingFlowers.jsx'
import profileImage from '../assets/profile1.jpeg'
import annaiiHospital from '../assets/Annaii Hospital, Health Assistant.jpg'
import maaSuvidha from '../assets/MaaSuvidha Web App.jpeg'
import maternalHealth from '../assets/Maternal Health Research Study.png'
import oneTreePerWeek from '../assets/One Tree Per Week (OTPw) Initiative.png'
import ssCreations from '../assets/S_S Creations Music Platform.png'

const HomePage = () => {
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
      {/* Hero Section */}
      <section id="hero" ref={setSectionRef('hero')} className="bg-gradient-to-br from-pink-100 to-pink-200 py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={20} section="hero" />
        <div className="container text-center relative z-10">
          <h1 className="text-5xl font-bold text-pink-600 mb-6">Imaya Varsha</h1>
          <p className="text-xl text-gray-700 mb-4">Researcher | Maternal Health & Community Development Leader | Coder | Artist</p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Passionate about advancing maternal health, community development, and technology for social good.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={setSectionRef('about')} className="py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={15} section="about" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-pink-600 mb-6">About Me</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                I am a driven student researcher and social impact innovator committed to improving lives through
                evidence-based and technology-enabled interventions. My work centers on maternal and community health
                — combining data-driven research, design thinking, and compassionate advocacy to develop scalable,
                sustainable solutions.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With experience spanning healthcare internships, social enterprises, and impact-led organizations,
                I aim to bridge the gap between science, empathy, and innovation — creating meaningful change in
                underserved communities through informed action and collaboration.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl">
                <img
                  src={profileImage}
                  alt="Imaya Varsha"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={setSectionRef('projects')} className="bg-pink-100 py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={25} section="projects" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Projects</h2>

            <div className="mb-16">
              <div className="space-y-12">
                {/* Project 1: Imayam Charitable Trust */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                  <div className="p-8">
                    <h4 className="text-3xl font-bold text-pink-600 mb-4">Imayam Charitable Trust</h4>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      Imayam Charitable Trust was established in 2025 to support rural communities by improving access to healthcare and education. It is a registered nonprofit organization under the Tamil Nadu Societies Registration Act, 1975, and works in collaboration with local partners, healthcare professionals, and volunteers to bring sustainable solutions to underserved communities. The Trust was formed with the belief that lasting change begins at the grassroots level, through compassion, service, and consistent community engagement.
                    </p>
                    <div className="bg-pink-50 p-6 rounded-xl mb-6">
                      <h5 className="text-lg font-semibold text-pink-600 mb-3">Our Mission:</h5>
                      <p className="text-gray-700 mb-4">To bridge rural healthcare gaps through grassroots engagement and youth-driven initiatives.</p>
                      <h5 className="text-lg font-semibold text-pink-600 mb-3">Key Focus Areas:</h5>
                      <p className="text-gray-700 mb-4">Maternal and neonatal health, Youth empowerment and leadership, Technology-based health awareness, Public health and hygiene campaigns, Environmental and community wellbeing.</p>
                      <h5 className="text-lg font-semibold text-pink-600 mb-3">Impact:</h5>
                      <p className="text-gray-700">Led ~270 health camps and 22 cervical cancer vaccination drives till date —reached 5k+ rural beneficiaries. Partnered with 70 local primary health care centres.</p>
                    </div>
                  </div>
                </div>

                {/* Project 2: Maa Suvidha */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                  <div className="p-8">
                    <h4 className="text-3xl font-bold text-pink-600 mb-4">Maa Suvidha</h4>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      Pre- & Post-Natal Care Initiative of Imayam Charitable Trust & Ekam Foundation. Ekam Foundation is a global non-profit for pediatric & maternal health in rural India and our partners in this project who are helping us reach thousands of women beneficiaries with maternal care services.
                    </p>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      Under this brand, I developed a web-app with 10+ local languages for tracking KMC kit usage. It also has additional features such as tracking fetal growth, associated guidance, immunization and health-check tracker, and general nutritional information. An "Ask Maa" chatbot integrated within the app helps users ask questions directly in their regional dialect and get assistance. Additional features for making the app more user-friendly are under development in collaboration with Ekam.
                    </p>
                    <div className="bg-pink-50 p-6 rounded-xl mb-6">
                      <h5 className="text-lg font-semibold text-pink-600 mb-3">Key Achievements:</h5>
                      <p className="text-gray-700">I also designed the KMC kits with inputs from doctors, Anganvadi workers, and PHC workers and distributed them across 20+ villages in Tamil Nadu.</p>
                    </div>
                  </div>
                </div>

                {/* Project 3: Author, Researcher */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                  <div className="p-8">
                    <h4 className="text-3xl font-bold text-pink-600 mb-4">Author, Researcher</h4>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      Conducted a cross-sectional study examining maternal and child health service utilization at Anganwadi Centres (AWCs) in rural Tamil Nadu, focusing on postpartum women. Among 102 participants, Take-Home Rations (THR) were universally accessed (100%), whereas uptake of behaviour-dependent services—postnatal visits (17.2%), newborn care advice (20.7%), and growth monitoring (47.1%)—was low.
                    </p>
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      Key barriers included social/cultural factors, distance, and operational inefficiencies, while staff behaviour strongly influenced perceived helpfulness. Frequency of visits correlated with newborn care access and reduced cultural barriers. Findings highlight that infrastructure alone does not ensure impact; enhancing staff training, cultural engagement, and structured service delivery is critical to strengthen ICDS effectiveness.
                    </p>
                    <div className="bg-pink-50 p-6 rounded-xl mb-6">
                      <h5 className="text-lg font-semibold text-pink-600 mb-3">Publication & Recognition:</h5>
                      <p className="text-gray-700">Communicated manuscript under review in SSRG International Journal of Humanities & Social Sciences. Awarded "Best Paper Presentation" award and Second Rank Certificate in Innosphere High School Research and Innovation Conference 2025.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>


        </div>
      </section>

      {/* Internship Section */}
      <section id="internships" ref={setSectionRef('internships')} className="py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={20} section="internships" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Internships</h2>
          
          <div className="space-y-12">
            {/* Internship 1: Annaii Hospital */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Health Assistant & Mental Health Consultant</h4>
                    <p className="text-lg text-gray-600">Annaii Hospital</p>
                  </div>
                  <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Clinical Internship
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  During my clinical internship in the Department of Obstetrics and Gynecology at Annai Hospital, I shadowed senior OB-GYNs across over 120 patient encounters, gaining direct exposure to both routine and high-risk obstetric care. I closely observed procedures including fetal heart rate monitoring, vacuum-assisted vaginal deliveries, and mediolateral episiotomies performed to minimize perineal trauma and reduce the risk of third-degree tears.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  My exposure to high-risk cases - such as preeclampsia, placenta previa, and obstructed labor- enhanced my understanding of critical decision-making in emergency obstetric scenarios, including the prevention of uterine rupture and postpartum hemorrhage through timely clinical intervention.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Leadership & Mental Health Support:</h5>
                  <p className="text-gray-700 mb-4">
                    Beyond observation, I assumed active leadership as the intern team coordinator. I oversaw real-time patient data entry, managed intern schedules for pre- and postnatal rounds, and facilitated interdisciplinary communication between obstetrics, psychiatry, and nursing units to ensure continuity of care.
                  </p>
                  <p className="text-gray-700">
                    A key component of my role involved supporting postpartum patients through mental health screenings. I administered the Edinburgh Postnatal Depression Scale (EPDS) to over 30+ new mothers, identifying early signs of perinatal mood disorders. Collaborating with licensed psychologists, I helped deliver structured psychoeducation sessions on coping strategies, maternal-infant bonding, and postnatal self-care.
                  </p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  I also offered reflective listening sessions- providing a safe space for emotional expression that significantly improved trust and adherence to postpartum care regimens. This integration of clinical shadowing with psychosocial support deepened my diagnostic acuity- enabling me to connect physiological symptoms with underlying emotional distress - and solidified my ability to operate within a multidisciplinary maternal health framework. It also strengthened my leadership, patient-centered communication, and systems-based thinking, all of which are essential to advancing comprehensive, equitable women's healthcare.
                </p>
              </div>
            </div>

            {/* Internship 2: EOS Initiative */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Research and Development Intern</h4>
                    <p className="text-lg text-gray-600">EOS Initiative (RDT Team)</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Robotics/Technology
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  I organized Mission 404, a flagship initiative designed to teach STEM and coding to middle and high school students through interactive, beginner-friendly AI modules. These included activities like building simple decision-making bots and health symptom checkers to demonstrate how AI can be used in real life.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Educational Content Creation:</h5>
                  <p className="text-gray-700 mb-4">
                    To make complex topics easier to grasp, I wrote a series of "Myth Buster" articles—debunking ideas like "AI will replace doctors," and explaining how machine learning supports, rather than replaces, human care in healthcare settings.
                  </p>
                  <p className="text-gray-700">
                    I also authored the EOS Writing Style Guide (v0.1), which is now used by 100+ interns across the organization, and created a Research Toolkit to help younger students explore AI in healthcare with clarity and structure.
                  </p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  My role also included developing coding assignments in Python, managing backend content on GitHub, and organizing project resources through Notion. This experience deepened my skills in research communication, technical writing, and collaboration—while showing me how education and empathy can work together to make technology more human.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Service Section */}
      <section id="community-service" ref={setSectionRef('community-service')} className="bg-pink-100 py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={18} section="community-service" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Community Service</h2>
          
          <div className="space-y-12">
            {/* Community Service 1: One Tree Per Week */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">One Tree Per Week</h4>
                    <p className="text-lg text-gray-600">Reforestation flagship under National Service Scheme Programme, RVS College</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Environmental Conservation
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Advanced OTPw's mission to combat deforestation by restoring degraded red and alluvial soil regions in Pallapalayam and nearby villages. Led a flagship reforestation project that planted 1,000 native saplings in Pallapalayam, introducing simulation-based growth planning to optimize long-term ecosystem recovery.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Key Achievements:</h5>
                  <p className="text-gray-700 mb-4">
                    On 14-08-2022, organized the 11th tree-planting drive near the remote Peedampalli Pond, where 750 saplings were planted in erosion-prone terrain with limited groundwater.
                  </p>
                  <p className="text-gray-700">
                    Conducted comprehensive soil health assessments, including pH analysis, organic carbon content, moisture retention capacity, microbial biomass estimation, and nutrient profiling (NPK levels), to select suitable native species and enhance soil resilience.
                  </p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Researched the impact of estrogen contamination on microbial diversity and plant uptake, integrating findings into restoration protocols. This initiative deepened my skills in environmental diagnostics, strategic reforestation, and grassroots ecological planning.
                </p>
              </div>
            </div>

            {/* Community Service 2: Tribes for Good & Kshamata */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Senior Health Advocate Intern</h4>
                    <p className="text-lg text-gray-600">Tribes for Good and Community Development Intern, Kshamata</p>
                  </div>
                  <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Health Advocacy
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Over the course of a three-week health outreach initiative, I conducted over 25 hours of bilingual (Hindi and English) educational workshops in transitional care homes across Maharashtra, targeting adolescent survivors of human trafficking. These sessions focused on critical aspects of reproductive and preventive health, specifically malnutrition, HPV transmission, and gender-based violence, with an emphasis on menstrual hygiene management, HPV vaccination, and early identification and screening protocols for cervical, endometrial, and ovarian cancers.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Educational Materials & Curriculum Design:</h5>
                  <p className="text-gray-700 mb-4">
                    I independently designed and delivered the sessions, rather than assisting, ensuring the curriculum was adapted for varied literacy levels. To facilitate comprehension, I created visual-first educational materials using Canva, relying on infographics, culturally sensitive illustrations, and scenario-based diagrams, tailored for semi-literate audiences.
                  </p>
                  <p className="text-gray-700">
                    HPV vaccination protocols were a central component. I detailed the immunological rationale behind early vaccination, dosage timelines, and its efficacy in preventing high-risk HPV strains linked to cervical neoplasia. Vaccine hesitancy and misinformation were addressed through open discussions and evidence-based communication strategies.
                  </p>
                </div>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Fundraising & Impact:</h5>
                  <p className="text-gray-700">
                    Simultaneously, I initiated a grassroots fundraising campaign through digital outreach, local community networks, and targeted donor engagement, raising ₹35,000. These funds were deployed to provide individualized nutrition kits, menstrual hygiene supplies, and to cover transportation and logistical costs for medical consultations and vaccination appointments.
                  </p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  This project strengthened my competencies in health communication, community mobilization, and public health advocacy. More importantly, it contributed to advancing reproductive health equity among a highly vulnerable population through sustainable, evidence-informed intervention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section id="other-projects" ref={setSectionRef('other-projects')} className="py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={22} section="other-projects" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Other Projects</h2>
          
          <div className="space-y-12">
            {/* Other Project 1: Swim Team Captain */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Swim Team Captain</h4>
                    <p className="text-lg text-gray-600">S Cube</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Sports Leadership
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  As Captain of S Cube, a swimming club for underprivileged youth in Tamil Nadu, I led 100+ athletes - particularly girls from low-income and rural communities - toward district and state-level competitions. Promoted from member (2021) to Vice Captain (2023) and Captain (2024), I designed structured training plans, introduced peer coaching models, and used Excel to track lap times, attendance, and individual progress.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Impact & Results:</h5>
                  <p className="text-gray-700 mb-4">
                    These tools helped identify performance plateaus and tailor interventions, resulting in a 17% increase in state-level qualifiers over two years. I facilitated registration for meets, sourced low-cost gear, and organized transportation, ensuring that financial barriers never blocked talent.
                  </p>
                  <p className="text-gray-700">
                    When conflicts arose - between students, or between discipline and burnout - I meditated with empathy and firmness. This journey honed my leadership, coaching, and conflict-resolution skills, while advancing the club's mission: to use sport as a path to confidence, discipline, and social mobility.
                  </p>
                </div>
              </div>
            </div>

            {/* Other Project 2: S_S Creations */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Co-Founder and Song Designer</h4>
                    <p className="text-lg text-gray-600">S_S Creations</p>
                  </div>
                  <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Creative Arts
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Founded S_S Creations to promote emotional well-being through therapeutic music addressing themes like love, grief, and healing. I composed and produced original songs—such as 404: Soulmate Not Found and Let Me Be Me—that offer solace and self-reflection.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Platforms & Links:</h5>
                  <p className="text-gray-700 mb-4">
                    <a href="https://www.instagram.com/s_screations101?igsh=MTYxdWQxaDIxMGdheA%3D%3D" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800 underline">Instagram: @s_screations101</a>
                  </p>
                  <p className="text-gray-700">
                    <a href="https://sspapr2007.wixsite.com/s_screations/home" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800 underline">Website: S_S Creations</a>
                  </p>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  I led a team of collaborators, managed content release schedules, and oversaw creative direction. Using platforms like Instagram and YouTube, we grew our listener base and created a supportive space for mental health through art. Skills developed include leadership, songwriting, emotional intelligence, and digital marketing.
                </p>
              </div>
            </div>

            {/* Other Project 3: Purple Tutor */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h4 className="text-3xl font-bold text-pink-600 mb-2">Intermediate Python Coder</h4>
                    <p className="text-lg text-gray-600">Purple Tutor</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mt-2 md:mt-0">
                    Coding Education
                  </span>
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  I led coding workshops for 30+ high school students (grades 11 and 12) from Tamil Nadu, Karnataka, and Odisha—many from rural areas with limited access to technology. Using platforms like Replit and CodePen, I introduced them to core Python skills and beginner AI concepts such as decision trees and basic data classification.
                </p>
                <div className="bg-pink-50 p-6 rounded-xl mb-6">
                  <h5 className="text-lg font-semibold text-pink-600 mb-3">Hands-on Projects & Impact:</h5>
                  <p className="text-gray-700 mb-4">
                    We built hands-on projects like a BMI calculator, a yoga pose timer, and wellness quizzes, allowing students to explore health tech while learning to code. I also facilitated open discussions on ethical AI in healthcare, using real-world case studies to spark awareness about bias, consent, and accessibility.
                  </p>
                  <p className="text-gray-700">
                    By tailoring lessons to their local contexts and needs, I helped bridge the digital divide and encouraged students to see coding not just as a skill, but as a way to uplift communities. This journey strengthened my ability to teach with empathy, lead with clarity, and make technology more inclusive and purposeful.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <div className="my-16">
        <h3 className="text-3xl font-bold text-pink-600 mb-8 text-center">Photo Gallery</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
          {[
            {
              title: "Annaii Hospital",
              description: "Clinical internship experience in OB/GYN department, shadowing senior doctors and providing patient care support",
              image: annaiiHospital
            },
            {
              title: "Maa Suvidha Web App",
              description: "Innovative maternal health tracking platform with multilingual support and KMC kit distribution system",
              image: maaSuvidha
            },
            {
              title: "Maternal Health Research",
              description: "Research study on maternal and child health service utilization at Anganwadi Centres in rural Tamil Nadu",
              image: maternalHealth
            },
            {
              title: "One Tree Per Week",
              description: "Environmental conservation initiative planting 1,750+ native saplings and conducting soil health assessments",
              image: oneTreePerWeek
            },
            {
              title: "S_S Creations",
              description: "Music platform promoting emotional well-being through therapeutic songs addressing themes of healing and growth",
              image: ssCreations
            }
          ].map((photo, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
              <div className="h-48 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h4 className="text-lg font-semibold text-pink-600 mb-2">{photo.title}</h4>
                <p className="text-gray-600 text-sm">{photo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Highlights */}
      <section ref={setSectionRef('highlights')} className="py-16 opacity-0 relative overflow-hidden">
        <FloatingFlowers count={16} section="highlights" />
        <div className="container relative z-10">
          <h2 className="text-4xl font-bold text-pink-600 text-center mb-12">Portfolio Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">Research Excellence</h3>
              <p className="text-gray-600">Conducting impactful research on maternal and child health service utilization</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">Community Impact</h3>
              <p className="text-gray-600">Leading health camps and vaccination drives reaching 5k+ rural beneficiaries</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">Tech Innovation</h3>
              <p className="text-gray-600">Developing web-apps and digital solutions for maternal health tracking</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-pink-600 mb-4">Creative Expression</h3>
              <p className="text-gray-600">Founding S_S Creations for therapeutic music and emotional well-being</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage