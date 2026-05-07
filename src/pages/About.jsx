import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* Header */}
      <header className="mb-20 text-center md:text-left">
        <span className="inline-block py-1 px-3 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-4 rounded-full">EST. 2012</span>
        <h1 className="text-4xl md:text-7xl font-headline font-black text-primary tracking-tighter mb-6">Our Legacy of<br/><span className="text-secondary-container">Excellence</span></h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed font-medium">Since our founding, St. Mary's Higher Secondary School Melpalai has been dedicated to cultivating the global leaders of tomorrow through a balanced, values-driven education.</p>
      </header>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-32">
        <div className="bg-surface-container p-6 md:p-8 rounded-xl border border-outline-variant/10">
          <div className="text-3xl md:text-5xl font-headline font-black text-primary mb-2">15+</div>
          <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Years of Impact</div>
        </div>
        <div className="bg-surface-container p-6 md:p-8 rounded-xl border border-outline-variant/10">
          <div className="text-3xl md:text-5xl font-headline font-black text-primary mb-2">50+</div>
          <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Expert Faculty</div>
        </div>
        <div className="bg-surface-container p-6 md:p-8 rounded-xl border border-outline-variant/10">
          <div className="text-3xl md:text-5xl font-headline font-black text-primary mb-2">1000+</div>
          <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Global Alumni</div>
        </div>
        <div className="bg-surface-container p-6 md:p-8 rounded-xl border border-outline-variant/10">
          <div className="text-3xl md:text-5xl font-headline font-black text-primary mb-2">25+</div>
          <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Awards Won</div>
        </div>
      </div>

      {/* Philosophy Section */}
      <section className="grid lg:grid-cols-2 gap-16 mb-32 items-center">
        <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
          <img alt="School Leadership" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBImDuvFhX0LLovEnvSSqD0VpkIO3tGX29EwuSshc7HGUYB9wwWuVa4DW_XnRH70sZCg7E8mFHZviDPTwIfu2l9gBf_a_1nFkQOAuW3RvUZUex-t24B_lzW45HFH6DYG55zyE9NaGVeG70jwcrNaiNmefjuKS4ea1nZxM_b0VRwd81DmJOxLJduOsWr9nwC686u7UCwWdexZFn1DS1w8ynY2FPc0Vb_73BMPdAOJns3lsMucmrJGdv1Y-7lWWfkr-wfeKGM_NIpSfc" />
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
        </div>
        <div>
          <h2 className="text-3xl md:text-5xl font-headline font-black text-primary mb-8 leading-tight">Our Philosophy:<br/>Growth Without Limits</h2>
          <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
            <p>At St. Mary's Higher Secondary School, we believe that education is more than just academic mastery. It is about the holistic development of the child—mentally, physically, and emotionally.</p>
            <p>Our curriculum is designed to foster critical thinking, creativity, and empathy, ensuring that our students are not just prepared for exams, but for life in a rapidly changing world.</p>
            <ul className="space-y-4 pt-4">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-container mt-1">check_circle</span>
                <span>Individualized learning paths for every student.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-container mt-1">check_circle</span>
                <span>Focus on emotional intelligence and leadership.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary-container mt-1">check_circle</span>
                <span>Global exposure through exchange programs and partnerships.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface-container rounded-[4rem] px-8 md:px-20 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-headline font-black text-primary mb-4">Our Core Values</h2>
          <p className="text-slate-500 font-medium tracking-wide">THE FOUNDATION OF OUR COMMUNITY</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { title: 'Intimate Class Sizes', desc: 'A 1:12 teacher-student ratio ensures your child receives the personalized attention required for holistic development.', icon: 'groups' },
            { title: 'Global Curriculum', desc: 'Integrated IB-aligned standards combined with STEM and Arts focus for a well-rounded academic foundation.', icon: 'import_contacts' },
            { title: 'Expert Faculty', desc: '100% of our teaching staff hold advanced degrees and are certified in international pedagogical methods.', icon: 'workspace_premium' },
            { title: 'Future-Ready', desc: 'Beyond textbooks: coding, public speaking, and environmental ethics are core components of our program.', icon: 'trending_up' }
          ].map((value, idx) => (
            <div key={idx} className="bg-surface-container-low p-8 rounded-xl border border-transparent hover:border-amber-500/30 transition-all group lift-on-hover">
              <div className="w-14 h-14 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">{value.icon}</span>
              </div>
              <h5 className="text-xl font-bold text-primary mb-3">{value.title}</h5>
              <p className="text-sm text-slate-600 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Join */}
      <section className="mb-16">
        <div className="bg-surface-container-lowest p-12 rounded-xl shadow-[0_20px_50px_-12px_rgba(0,35,111,0.08)] flex flex-col md:flex-row items-center gap-12 border border-outline-variant/15">
          <div className="shrink-0 w-24 h-24 bg-secondary-container rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
          </div>
          <div className="grow">
            <h3 className="text-2xl font-headline font-bold text-primary mb-2">Ready to join our school family?</h3>
            <p className="text-slate-600">Applications for the next academic year are now open. Visit our portal to start your journey.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-variant text-primary text-xs font-bold rounded-full">LIMITED SEATS</span>
              <span className="px-3 py-1 bg-surface-variant text-primary text-xs font-bold rounded-full">SCHOLARSHIPS AVAILABLE</span>
            </div>
          </div>
          <div className="shrink-0">
            <Link to="/admissions" className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-primary/30 transition-all inline-block">
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
