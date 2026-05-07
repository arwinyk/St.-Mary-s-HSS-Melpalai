import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[500px] md:min-h-[795px] flex items-center pt-16 md:pt-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="St. Mary's Higher Secondary School Melpalai Campus" className="w-full h-full object-cover" src="/hero-bg.png" />
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-7 py-12 md:py-0">
            <span className="inline-block py-1.5 px-4 md:py-2 md:px-6 rounded-full bg-amber-100 text-blue-900 font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase mb-4 md:mb-6">Innovate • Inspire • Impact</span>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-7xl font-extrabold text-primary tracking-tighter leading-[1.1] mb-6 md:mb-8">
              Excellence in Education,<br /><span className="text-secondary-container">Rooted in Values</span>
            </h1>

            <div className="flex flex-wrap gap-4">
              <Link to="/admissions" className="bg-primary text-white px-6 py-3.5 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg shadow-lg hover:shadow-primary/20 transition-all lift-on-hover inline-block">
                Inquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MOTTO SECTION ===== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-pretty">
          <h2 className="font-headline text-2xl md:text-5xl font-black text-primary mb-8 md:mb-12 uppercase tracking-tight">Innovate • Inspire • Impact</h2>
          <div className="max-w-3xl mx-auto space-y-6 md:space-y-8">
            <p className="text-xl md:text-2xl text-slate-700 font-light leading-relaxed">
              We aim to develop creative thinkers, motivate them to achieve greatness, and empower them to make a positive difference in the world.
            </p>
            <div className="w-12 md:w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
            <p className="text-xs md:text-lg font-medium text-slate-500 uppercase tracking-[0.3em]">
              A new platform for accessible primary education
            </p>
          </div>
        </div>
      </section>

      {/* ===== STATS TICKER ===== */}
      <section className="bg-primary py-8 overflow-hidden">
        <div className="animate-marquee">
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Montessori Excellence</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Academic Innovation</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Professional Nurturing</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Jolly Phonics</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Corporate Learning</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          {/* Duplicate for loop */}
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Montessori Excellence</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Academic Innovation</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Professional Nurturing</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Jolly Phonics</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
          <span className="text-white font-headline font-bold text-lg px-4 uppercase tracking-widest">Corporate Learning</span>
          <span className="text-secondary-container font-bold text-lg px-4">•</span>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-primary mb-4">Our Commitment to Excellence</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg font-medium">Fostering an environment where academic rigor meets creative freedom.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {/* Montessori Excellence */}
            <div className="bg-white p-6 md:p-12 rounded-3xl md:rounded-[2rem] shadow-sm border border-slate-100 lift-on-hover">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                <span className="material-symbols-outlined text-primary text-2xl md:text-3xl">child_care</span>
              </div>
              <h3 className="text-xl md:text-3xl font-headline font-bold text-primary mb-4 md:mb-6">Montessori Approach</h3>
              <p className="text-slate-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                We embrace the Montessori method, fostering independence and a natural love for learning at each child's own pace.
              </p>
              <div className="aspect-video rounded-2xl overflow-hidden shadow-inner">
                <img alt="Montessori Learning" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBImDuvFhX0LLovEnvSSqD0VpkIO3tGX29EwuSshc7HGUYB9wwWuVa4DW_XnRH70sZCg7E8mFHZviDPTwIfu2l9gBf_a_1nFkQOAuW3RvUZUex-t24B_lzW45HFH6DYG55zyE9NaGVeG70jwcrNaiNmefjuKS4ea1nZxM_b0VRwd81DmJOxLJduOsWr9nwC686u7UCwWdexZFn1DS1w8ynY2FPc0Vb_73BMPdAOJns3lsMucmrJGdv1Y-7lWWfkr-wfeKGM_NIpSfc" />
              </div>
            </div>
            {/* Jolly Phonics */}
            <div className="bg-white p-6 md:p-12 rounded-3xl md:rounded-[2rem] shadow-sm border border-slate-100 lift-on-hover">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                <span className="material-symbols-outlined text-amber-600 text-2xl md:text-3xl">menu_book</span>
              </div>
              <h3 className="text-xl md:text-3xl font-headline font-bold text-primary mb-4 md:mb-6">Jolly Phonics</h3>
              <p className="text-slate-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                A world-renowned multi-sensory foundation for literacy, integrated with modern learning standards.
              </p>
              <div className="aspect-video rounded-2xl overflow-hidden shadow-inner">
                <img alt="Jolly Phonics Learning" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7-Lya2CeF-bEbvkzzQip8DiK76IhiBEu5oX9_9_o6n8mCkaSe6a_1aNzkQ5DpnFL15Bw2dz6YAv_c7dO-3dvIXUduwAdQJecs8UiCcAdvZ-lao9UcJt5XuSOlfsqOSI6NnfZEhIjO1T2dyxQKmpShF5ZrvWb7H0F1qG-igdWDNEOyMd6g4E1Yja66JZWrTWEqFya5VxlQKiVp_DvRxIIFUAx7Yptq6-hk9LdIvpsN4l5P1hoTmBgmZrpDzvOwNiMtK4yTf4ne4bI" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Life Section */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-container-lowest p-8 rounded-xl lift-on-hover shadow-sm border border-outline-variant/10 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              <div>
                <h4 className="font-headline text-2xl font-bold text-primary mb-2">Campus Life</h4>
                <p className="text-sm text-on-surface-variant">Beyond academics, we offer 50+ extracurricular activities from robotics to ballet.</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1 text-secondary font-bold text-sm group">
                  Explore <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">arrow_forward</span>
                </Link>
              </div>
              <div className="relative flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary-container text-6xl opacity-20">sports_soccer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-primary mb-4">Why Choose Us?</h2>
          <div className="w-12 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          <div className="text-center group">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl transition-colors">groups</span>
            </div>
            <h5 className="text-xl font-bold text-primary mb-4">15:1 Ratio</h5>
            <p className="text-slate-500 text-sm leading-relaxed">Personalized attention for every student's growth.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl transition-colors">import_contacts</span>
            </div>
            <h5 className="text-xl font-bold text-primary mb-4">International</h5>
            <p className="text-slate-500 text-sm leading-relaxed">Global standards integrated with local values.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl transition-colors">workspace_premium</span>
            </div>
            <h5 className="text-xl font-bold text-primary mb-4">Expert Faculty</h5>
            <p className="text-slate-600 text-sm leading-relaxed">Highly qualified and nurturing educators.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-all duration-300">
              <span className="material-symbols-outlined text-primary group-hover:text-white text-3xl transition-colors">trending_up</span>
            </div>
            <h5 className="text-xl font-bold text-primary mb-4">Future-Ready</h5>
            <p className="text-slate-600 text-sm leading-relaxed">Empowering minds for a positive global impact.</p>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <div className="relative bg-primary overflow-hidden rounded-2xl md:rounded-[3rem] p-8 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 text-center lg:text-left">
          <div className="absolute inset-0 opacity-10">
            <img alt="Library background" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqNCr1TR4EgX9Pj59r2TyxiABrkHF5XSZ6RbN9USNvyXEP5Dsj4losqkvWf8YLbflhYb-aHoN2ePujfrSXqO97BRMCQwn0iAvLrxeoc5zhcbaWIfk2N6nrLkBYbdHaFKwaWDWw72F2R0E_8MiY-rqZ4Y5rqVQeSWCwO4eExxlzmlVUx9ilH_m2xx2WSKp1D0MCRy8kPY6-CcZOzUg0tal40IsebbSUxz-heMIY-426vCerZZrNwvEEmVcIImhquMFMkIUg54ilhEQ" />
          </div>
          <div className="relative z-10 max-w-xl">
            <h2 className="font-headline text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 leading-tight">Admissions Open<br />2026-2027</h2>
            <p className="text-blue-100 text-lg md:text-xl leading-relaxed opacity-90">Secure your child's future at Melpalai's most prestigious learning center. Limited seats available for our early bird enrollment.</p>
          </div>
          <div className="relative z-10 w-full sm:w-auto">
            <Link to="/admissions" className="w-full sm:w-auto bg-gradient-to-r from-secondary-container to-amber-400 text-on-secondary-container px-8 py-5 md:px-12 md:py-6 rounded-full font-black text-lg md:text-xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-3">
              Join the Cohort
              <span className="material-symbols-outlined">trending_flat</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
