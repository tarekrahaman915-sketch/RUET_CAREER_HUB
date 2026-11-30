// Comprehensive knowledge base tailored for RUET students, faculty, and alumni
export const KNOWLEDGE_BASE = [
  // --- STUDENTS: Higher Studies & Study Abroad ---
  {
    keywords: ['daad', 'germany', 'higher study germany', 'german', 'masters in germany'],
    category: 'Student',
    title: 'Higher Studies in Germany (DAAD & Public Universities)',
    response: `### 🇩🇪 Guideline for Higher Studies in Germany (RUET Students)
1. **Tuition-Free Education:** Most public universities in Germany (TU9, etc.) charge zero tuition fees for both EU and non-EU students (only a nominal semester fee of €250–€350).
2. **Requirements:**
   - **CGPA:** Aim for 3.20+ (German grade equivalent 2.5 or better).
   - **Language:** IELTS 6.5–7.0 (for English-taught programs). German A1/A2 is helpful for daily life.
   - **Curriculum Match:** German universities strictly evaluate module/credit matching with your RUET syllabus.
3. **Key Scholarships:**
   - **DAAD Scholarship:** Covers living expenses (€934/month), health insurance, and travel allowance.
   - **Erasmus+:** Exchange and master funding options.
4. **Timeline & Process:**
   - **Winter Semester (starts Oct):** Applications open Dec–March / July 15 deadline.
   - **Block Account:** Required for visa (~€11,208/year via Expatrio/Fintiba).
   - Check programs on [daad.de/en](https://www.daad.de/en/) or the **Study Abroad** section on this platform!`
  },
  {
    keywords: ['usa', 'gre', 'phd in usa', 'ra', 'ta', 'masters in usa', 'america'],
    category: 'Student',
    title: 'Higher Studies in USA (Graduate Assistantships RA/TA)',
    response: `### 🇺🇸 US Graduate Studies (Direct PhD & MS with Funding)
1. **Full Funding via Assistantships:**
   - **Graduate Research Assistantship (GRA):** Work on a professor's funded project.
   - **Graduate Teaching Assistantship (GTA):** Assist in undergraduate lab grading/lecturing. Both usually provide **100% tuition waiver + monthly stipend ($1,800–$2,800)**.
2. **Key Preparation Timeline (Senior Year / 7th & 8th Semester):**
   - **Tests:** GRE (General test; target Quant 162+) and TOEFL (target 90+) or IELTS (target 7.0+).
   - **Cold Emailing (Aug–Nov):** Reach out to prospective professors whose research matches your undergraduate thesis or projects. Keep emails concise (under 250 words) with your CV and 2-sentence thesis summary.
   - **Application Deadlines:** Dec 1 – Jan 15 for Fall admission.
3. **Key Documents:** Statement of Purpose (SOP), 3 Letters of Recommendation (from RUET faculty), and official transcripts.`
  },
  {
    keywords: ['erasmus', 'europe', 'scholarship', 'chevening', 'mext', 'japan'],
    category: 'Student',
    title: 'International Prestigious Scholarships (Erasmus, MEXT, Chevening)',
    response: `### 🌍 Global Funded Scholarships
- **Erasmus Mundus (EU):** Full funding covering tuition, travel (€3,000/yr), and €1,000/month stipend across 2–3 European countries. Application window: Oct–Jan. No professor contact needed!
- **MEXT (Japan):** Embassy and University tracks. 100% tuition covered + ¥144,000/month stipend. Japanese tech labs (Tokyo Tech, Kyoto, Tohoku) actively recruit ETE, CSE, and EEE grads.
- **Chevening (UK):** UK government global scholarship for 1-year master's degrees with 2 years of work experience.`
  },

  // --- STUDENTS: Career Roadmaps & Tech Skills ---
  {
    keywords: ['embedded', 'iot', 'firmware', 'microcontroller', 'arm', 'rtos', 'stm32'],
    category: 'Student',
    title: 'Embedded Systems & Firmware Engineering Roadmap',
    response: `### ⚡ Embedded Systems & Firmware Roadmap (for ETE/EEE/CSE)
1. **Core Programming:**
   - **Embedded C:** Bitwise operations, volatile keyword, pointers, memory mapping, interrupt service routines (ISR).
   - **C++ for Embedded:** Object-oriented patterns for hardware abstraction.
2. **Microcontroller Architecture:**
   - ARM Cortex-M (STM32, NXP) and ESP32.
   - Communication protocols: **UART, SPI, I2C, CAN, USB**.
   - Bare-metal register programming and HAL/LL drivers.
3. **Real-Time Operating Systems (RTOS):**
   - FreeRTOS: Tasks, queues, semaphores, mutexes, event groups, and priority inversion.
4. **Hardware & Tools:**
   - Oscilloscope, Logic Analyzer, Multimeter.
   - Schematic & PCB design: KiCad or Altium Designer.
5. **Industry Advice in BD:** Companies like Ulkasemi, Neural Semiconductor, TigerIT, and automotive/IoT startups look for demonstrable hardware projects with clean GitHub code.`
  },
  {
    keywords: ['telecom', 'rf', 'antenna', '5g', '6g', 'microwave', 'wireless'],
    category: 'Student',
    title: 'Telecom & RF Engineering Roadmap',
    response: `### 📡 Telecommunication & RF Engineering Roadmap
1. **Electromagnetic Theory & RF Fundamentals:**
   - Wave propagation, transmission lines, Smith Chart, S-parameters, impedance matching.
2. **Simulation Tools:**
   - **CST Studio Suite & ANSYS HFSS:** Microstrip patch antennas, MIMO antenna arrays, metamaterials, and filters.
   - **MATLAB:** 5G Toolbox, digital signal modulation (QAM, OFDM), channel estimation.
3. **Cellular & Modern Networks:**
   - 4G LTE, 5G NR architecture, Open-RAN (O-RAN), massive MIMO, beamforming.
4. **Careers:**
   - Mobile Operators: Grameenphone, Robi, Banglalink, Teletalk.
   - Vendors: Huawei, Ericsson, ZTE.
   - Global Research: High demand for PhD candidates in wireless THz and 6G communication.`
  },
  {
    keywords: ['software', 'web', 'mern', 'fullstack', 'react', 'dsa', 'leetcode'],
    category: 'Student',
    title: 'Software Engineering & Full-Stack Roadmap',
    response: `### 💻 Software Engineering Roadmap
1. **Data Structures & Algorithms (DSA):**
   - Solve 150+ LeetCode problems (Arrays, Two Pointers, Trees, Graphs, DP).
2. **Modern Stack:**
   - **Frontend:** React, TypeScript, Next.js, Tailwind CSS.
   - **Backend:** Node.js/Express, Python (FastAPI), or Go.
   - **Databases:** PostgreSQL, MongoDB, Redis caching.
3. **System Design & DevOps:**
   - RESTful APIs, Docker containerization, CI/CD, AWS or GCP basics.
4. **Portfolio Checklist:**
   - 2 full-stack deployed projects with live demo and clean GitHub README.`
  },
  {
    keywords: ['cv', 'resume', 'ats', 'interview'],
    category: 'Student',
    title: 'CV & Resume Writing Tips for Engineers',
    response: `### 📄 High-Impact Technical Resume Checklist
1. **Length:** Exactly 1 page for undergraduate students and fresh graduates.
2. **Structure:**
   - Header (Name, Phone, Email, LinkedIn, GitHub, Portfolio).
   - Education (RUET, Degree, Department, CGPA if ≥ 3.0, expected graduation year).
   - Technical Skills (Languages, Frameworks, Tools, Hardware/Simulation).
   - Projects (3 key projects with title, tech stack, bullet points explaining what you built and the impact).
   - Research/Publications (IEEE formatted papers if any).
3. **Bullet Formula:** Start with strong action verbs: *"Designed...", "Implemented...", "Optimized...", "Built..."*.`
  },

  // --- FACULTY: Research & Guidance ---
  {
    keywords: ['faculty', 'research grant', 'funding', 'proposal', 'student research', 'supervision'],
    category: 'Faculty',
    title: 'Faculty Research Project & Student Guidance',
    response: `### 👨‍🏫 Guidelines for Faculty Members
1. **Undergraduate Research Mentoring:**
   - Assign defined scope projects (e.g. 6-8 months) with specific simulation or experimental targets.
   - Encourage students to submit to IEEE flagship conferences (ICCIT, TENSYMP, WIECON-ECE).
2. **Posting Research Opportunities on RUET Career HUB:**
   - Navigate to your **Faculty Dashboard → Research Opportunity**.
   - Specify required prerequisites (e.g., MATLAB, C++, CST Studio, GPA threshold).
3. **Recommendation Letters (LOR):**
   - Highlight student's independent problem-solving skills, academic standing in class, and project contributions.`
  },

  // --- ALUMNI: Mentoring & Hiring ---
  {
    keywords: ['alumni', 'mentor', 'mentoring', 'give back', 'hire', 'job post'],
    category: 'Alumni',
    title: 'Alumni Mentorship & Recruitment Guidelines',
    response: `### 💼 Guidelines for RUET Alumni
1. **Becoming a Mentor:**
   - Turn on **Available as mentor** in your **Alumni Dashboard → Mentorship**.
   - Specify your preferred guidance areas (Mock Technical Interviews, CV Review, Abroad SOP Advice).
2. **Posting Job & Internship Openings:**
   - Post directly through **Alumni Dashboard → Postings** or **Job Position**.
   - Your openings will appear on the public **Jobs** board for RUET students.
3. **Conducting Sessions:**
   - Connect with juniors via Google Meet or platform direct messaging to guide them into industry roles.`
  }
]

export function findAIResponse(query, activeCategory) {
  const q = query.toLowerCase().trim()
  if (!q) return null

  const clean = q.replace(/[^a-z0-9\s]/g, '').trim()

  // 0. Handle natural conversational greetings
  const greetings = ['hi', 'hello', 'hey', 'salam', 'assalamu alaikum', 'assalamualaikum', 'hola', 'sup', 'yo', 'kemon acho', 'how are you']
  if (greetings.includes(clean) || clean.startsWith('hi ') || clean.startsWith('hello ') || clean.startsWith('hey ')) {
    return `### 👋 Hello! Welcome to RUET Career HUB AI Advisor!
I'm here to provide instant guidance for students, faculty, and alumni across all departments at RUET.

**How can I assist you today?**
- 🎓 **Higher Studies & Scholarships:** Ask about *DAAD Germany*, *US RA/TA Assistantships*, or *Erasmus Mundus*.
- ⚡ **Engineering Career Roadmaps:** Ask about *Embedded Systems & IoT*, *Telecom & 5G*, *Software Engineering*, or *Power Electronics*.
- 📄 **Job Preparation:** Ask about *CV & ATS guidelines*, *Interview tips*, or *RUET industrial training*.
- 🔬 **Academic Guidance:** Ask about *Undergraduate Thesis*, *CGPA requirements*, or *Reaching out to professors*.

💡 *Feel free to type any question or pick one of the quick suggestions!*`
  }

  // Polite acknowledgments
  if (['thanks', 'thank you', 'thx', 'dhonnobad', 'great', 'awesome', 'nice', 'good', 'perfect', 'ok', 'okay'].includes(clean)) {
    return `### 😊 You're very welcome!
I'm glad that was helpful! Let me know if you need more details about **scholarship deadlines**, **career roadmaps**, or **research guidance at RUET**. Best of luck with your academic journey! 🚀`
  }

  // Identity and help
  if (clean.includes('who are you') || clean.includes('what can you do') || clean.includes('help') || clean === 'info') {
    return `### 🤖 About RUET Career HUB AI Advisor
I am an interactive academic and career advisor engineered for the RUET engineering community.

**What I can do for you:**
- Provide complete scholarship application steps (DAAD Germany, US RA/TA, Erasmus Mundus, MEXT Japan).
- Generate engineering skill roadmaps for Embedded Systems, Telecom, Software, and Power.
- Advise on undergraduate research, IEEE publications, and supervisor selection.
- Assist faculty in mentoring students and drafting research calls.
- Connect alumni with junior mentoring and hiring opportunities.

Just ask any question directly, or click the suggested chips above!`
  }

  // CGPA & Academic guidelines
  if (clean.includes('cgpa') || clean.includes('gpa') || clean.includes('result') || clean.includes('grading')) {
    return `### 📊 CGPA Guideline for Higher Studies & Careers (RUET)
1. **For Higher Studies Abroad (US / Europe / Japan):**
   - **CGPA ≥ 3.50:** Highly competitive for direct PhD / MS with full RA/TA funding and top scholarships (DAAD, MEXT, Erasmus).
   - **CGPA 3.00 – 3.49:** Strong candidates! Strengthen your profile with GRE Quant (160+), IELTS (7.0+), and 1–2 IEEE conference/journal publications.
   - **CGPA < 3.00:** Target research supervisor matching, German public universities (grade conversion check), or gain 2 years of relevant industry experience before applying.
2. **For Software & Embedded Tech Careers:**
   - Skills, projects, GitHub code, and problem-solving (LeetCode / Codeforces) outweigh CGPA after clearing the initial interview screening threshold (usually 2.75–3.00).
3. **For Government & RUET Faculty Roles:**
   - RUET faculty recruitment generally requires 1st Class / minimum CGPA of 3.75 (or top 3 departmental ranking).`
  }

  // Undergraduate Thesis & Research
  if (clean.includes('thesis') || clean.includes('research') || clean.includes('publication') || clean.includes('paper') || clean.includes('ieee') || clean.includes('supervisor')) {
    return `### 🔬 Undergraduate Thesis & Research Guide (RUET)
1. **Choosing a Topic & Supervisor (6th / 7th Semester):**
   - Review your department faculty's recent publications in the **[Find people](/people)** directory.
   - Choose a field aligned with future graduate goals (e.g., Antenna design, Power Electronics, Biomedical Signal Analysis, Deep Learning).
2. **Execution Milestones:**
   - **Phase 1 (Literature Review):** Read 15–20 recent IEEE Transactions/Letters to identify research gaps.
   - **Phase 2 (Simulation & Design):** Use CST Studio Suite, HFSS, MATLAB/Simulink, LTspice, or Python.
   - **Phase 3 (Hardware / Validation):** Build prototype or perform parametric comparative study.
3. **Publishing Your Work:**
   - Target IEEE flagship conferences held in Bangladesh/Asia (ICCIT, WIECON-ECE, STI, TENSYMP) or IEEE Access/Transactions.
   - Having an IEEE paper gives you a massive advantage when applying for US RA positions!`
  }

  // ETE Department Specifics
  if (clean.includes('ete') || clean.includes('telecommunication') || clean.includes('telecom')) {
    return `### 📡 Department of Electronics & Telecommunication Engineering (ETE) at RUET
The **Department of ETE** at RUET is a premier engineering program focusing on modern communications, signal processing, and electronics.

1. **Key Focus Areas:**
   - 5G/6G Wireless Networks, MIMO & Beamforming
   - Microstrip Patch Antenna & Metamaterials (CST Studio / HFSS)
   - Embedded Systems, RTOS & IoT Hardware Design
   - High-Frequency Power Electronics & Resonant Converters
   - Digital Signal & Image Processing (DSP / Machine Learning)
2. **Faculty & Mentors:**
   - Connect with 23 active faculty members in the **[Find people](/people)** directory to explore ongoing research.
3. **Career Outlets:**
   - Global graduate studies with full funding (US, Germany, Japan, Canada).
   - Telecommunications industry (Mobile operators like Grameenphone/Robi, equipment vendors like Huawei/Ericsson).
   - Semiconductor & Embedded hardware firms (Ulkasemi, Neural Semiconductor, TigerIT).`
  }

  // Internship & Industrial Training
  if (clean.includes('internship') || clean.includes('industrial training') || clean.includes('attachment')) {
    return `### 🏭 Industrial Attachment & Internships for RUET Students
1. **Mandatory Industrial Training (6th / 7th Semester):**
   - Typically scheduled between 6th and 7th semester for 4 weeks.
   - Popular organizations: BTCL, Submarine Cable Co., Teletalk, PGCB, BPDB, Railway, Walton Hi-Tech, Beximco, and tech startups.
2. **Tech & Software Internships:**
   - Apply 3–4 months in advance with a clean 1-page ATS resume.
   - Explore live vacancies on the platform's **[Jobs](/jobs)** board.
3. **Getting Recommendation Letters:**
   - Request your departmental head or training coordinator for the official RUET endorsement letter.`
  }

  // 1. Direct match on keywords
  let bestMatch = null
  let maxScore = 0

  for (const item of KNOWLEDGE_BASE) {
    let score = 0
    if (activeCategory && item.category === activeCategory) score += 2

    for (const kw of item.keywords) {
      if (q.includes(kw)) score += 5
      else {
        const words = kw.split(' ')
        for (const w of words) {
          if (w.length > 3 && q.includes(w)) score += 1
        }
      }
    }

    if (score > maxScore) {
      maxScore = score
      bestMatch = item
    }
  }

  if (bestMatch && maxScore >= 3) {
    return bestMatch.response
  }

  // Fallback intelligent general assistant
  return `### 🤖 RUET Career HUB AI Advisor
Thank you for your question regarding **"${query}"**!

Here is tailored guidance for RUETians:
- **For Students:**
  - Check the **Career Paths** (\`/careers\`) and **Roadmaps** (\`/roadmaps\`) section for step-by-step milestones.
  - Explore the **Find people** (\`/people\`) directory to connect with RUET faculty and alumni researchers.
  - Review live scholarship windows on the **Study Abroad** (\`/study-abroad\`) page.
- **For Faculty:**
  - Share project opportunities and departmental notices from your **Faculty Dashboard**.
- **For Alumni:**
  - Offer guidance or review junior resumes through the **Mentors** (\`/mentors\`) portal.

💡 *Tip: Try asking about specific topics like **"DAAD Germany"**, **"Embedded Systems roadmap"**, **"US RA/TA funding"**, **"CV writing tips"**, or **"Telecom 5G careers"**!*`
}
