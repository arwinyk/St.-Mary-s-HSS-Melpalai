import { Link } from 'react-router-dom';

const Academics = () => {
  return (
    <div className="bg-background">
      {/* Hero Header */}
      <section className="bg-primary pt-24 pb-32 px-6 md:px-8 text-center md:text-left">
        <div className="max-w-7xl mx-auto">
          <span className="text-secondary-container font-bold tracking-widest text-xs md:text-sm uppercase mb-4 block">Curriculum & Pedagogy</span>
          <h1 className="font-headline text-4xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1]">Future-Proof<br/><span className="text-on-primary-container">Learning Path</span></h1>
          <p className="text-on-primary-container max-w-2xl text-lg md:text-xl leading-relaxed font-medium">A blend of international standards and value-based teaching designed to nurture curiosity, resilience, and global competence.</p>
        </div>
      </section>

      {/* Program Blocks */}
      <section className="-mt-16 px-6 md:px-8 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-50 hover:border-primary/10 transition-all lift-on-hover">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-primary text-3xl">child_care</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-primary mb-4">Foundation Phase</h3>
            <p className="text-slate-600 mb-6">Montessori-inspired early years focusing on sensory development and emotional regulation.</p>
            <ul className="space-y-3 text-sm text-slate-500 mb-8">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Jolly Phonics</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Sensory Play</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Social Integration</li>
            </ul>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-50 hover:border-primary/10 transition-all lift-on-hover">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-amber-600 text-3xl">school</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-primary mb-4">Primary Discovery</h3>
            <p className="text-slate-600 mb-6">Inquiry-based learning following global standards with a focus on core literacies.</p>
            <ul className="space-y-3 text-sm text-slate-500 mb-8">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Math Mastery</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> STEM Fundamentals</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Arts & Humanities</li>
            </ul>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-50 hover:border-primary/10 transition-all lift-on-hover">
            <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-purple-600 text-3xl">psychology</span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-primary mb-4">Holistic Prep</h3>
            <p className="text-slate-600 mb-6">Developing advanced reasoning and digital citizenship for the modern world.</p>
            <ul className="space-y-3 text-sm text-slate-500 mb-8">
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Critical Thinking</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Coding & Robotics</li>
              <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span> Leadership Labs</li>
            </ul>
          </div>
        </div>
      </section>

      {/* The 4C Philosophy */}
      <section className="bg-primary py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-headline text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">The 4C Core Competencies</h2>
            <div className="w-16 h-1 bg-secondary-container mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Creativity', desc: 'Fostering imagination and original thinking through interdisciplinary projects and artistic expression.', icon: 'palette' },
              { title: 'Confidence', desc: 'Empowering students to take risks, voice their ideas, and lead with empathy in a diverse community.', icon: 'rocket_launch' },
              { title: 'Communication', desc: 'Mastering the art of articulation, active listening, and digital literacy in a hyper-connected world.', icon: 'forum' }
            ].map((c, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm p-12 rounded-xl text-center space-y-6 border border-white/10 hover:bg-white/10 transition-all">
                <div className="w-20 h-20 bg-secondary-container rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>{c.icon}</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-white">{c.title}</h3>
                <p className="text-blue-100 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill-Based Features */}
      <section className="py-24 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <img className="rounded-xl shadow-2xl w-full" alt="Digital tablet with educational software" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlKv132tRjXIyQ3pjN2JNDlNudebFOW77CxNL5l_gLJH4yPMYymBg361D2azb1mXTqxmgG9TvI12vXIwYRb3IpptLsVpRvItYIjH3lrK8Scvu-fpMuosbUwbVd5JQ6FOEQXvSU0Gvrz-7LdSVVUwx6nY9vNzGXE4LcUmISxb9sVAhWU-OV6pLl86IxRFEYP3N31NNZPYIaXtjze-hXOjQCe3fFaGLIYM1prAV7_sX7R78fu-ws0ULRcAWMomIuzqf_qdoYucjfgyI" />
          </div>
          <div className="space-y-10">
            <div>
              <h2 className="font-headline text-4xl font-bold text-primary mb-6">Skill-Based Education Features</h2>
              <p className="text-on-surface-variant">Beyond the textbooks, we cultivate a toolkit of essential modern competencies.</p>
            </div>
            <div className="space-y-8">
              {[
                { title: 'Critical Reasoning', desc: 'Developing the ability to analyze information objectively and make reasoned judgments.', icon: 'psychology' },
                { title: 'Social Intelligence', desc: 'Building emotional awareness and collaborative skills through group-led initiatives.', icon: 'groups' },
                { title: 'Digital Citizenship', desc: 'Safe, ethical, and creative navigation of the digital world from an early age.', icon: 'code' }
              ].map((skill, idx) => (
                <div key={idx} className="flex items-start gap-6">
                  <div className="p-3 bg-white rounded-xl shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-primary">{skill.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-xl text-primary mb-2">{skill.title}</h4>
                    <p className="text-on-surface-variant text-sm">{skill.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/admissions" className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-white px-8 py-4 rounded-full font-bold shadow-lg lift-on-hover">
              Apply for 2026-2027 <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
