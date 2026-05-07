import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const Admissions = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob_day: '',
    dob_month: '',
    dob_year: '',
    grade: '',
    address: '',
    photo: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1995 - 2 }, (_, i) => currentYear - 3 - i);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'photo') {
      setFormData(prev => ({ ...prev, photo: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "admissions"), {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dob: `${formData.dob_year}-${formData.dob_month}-${formData.dob_day}`,
        grade: formData.grade,
        address: formData.address,
        photoFileName: formData.photo ? formData.photo.name : '',
        createdAt: serverTimestamp()
      });

      setIsSuccess(true);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("There was an error sending your application. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Header */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase rounded-full">Enrolling for 2026-2027</span>
              <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black text-primary leading-tight">Start Your<br/><span className="text-secondary-container">Legacy Here</span></h1>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">Secure a place for your child at St. Mary's Higher Secondary School Melpalai. Our admissions process is designed to identify students who will thrive in our collaborative, values-based environment.</p>
            </div>

            {/* Video Placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl group border-4 border-white">
              <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                <source src="/admission.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Steps */}
            <div className="space-y-6">
              {[
                { step: '01', title: 'Submit Online Inquiry', desc: 'Fill out the form with student and guardian details.' },
                { step: '02', title: 'Schedule a Visit', desc: 'Our team will contact you to arrange a campus tour.' },
                { step: '03', title: 'Interaction Session', desc: 'A short session to understand the student\'s learning style.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-2xl font-headline font-black text-secondary-container opacity-50">{item.step}</span>
                  <div>
                    <h4 className="font-bold text-primary">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl shadow-primary/5 border border-slate-100 overflow-hidden">
            <div className="bg-primary p-6 md:p-8 text-white">
              <h3 className="text-2xl font-headline font-bold">Application Form</h3>
              <p className="text-blue-100 text-sm opacity-80">Please provide accurate information for quick processing.</p>
            </div>

            {isSuccess ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">Application Submitted!</h3>
                <p className="text-slate-600">We have received your application. Our admissions office will contact you within 2-3 business days via email or phone.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-8">
                {/* Student Details */}
                <div className="space-y-6">
                  <h4 className="font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-50 pb-2">Student Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">First Name</label>
                      <input required name="firstName" value={formData.firstName} onChange={handleChange} type="text" placeholder="e.g., Aryan" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Last Name</label>
                      <input required name="lastName" value={formData.lastName} onChange={handleChange} type="text" placeholder="e.g., Sharma" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"/>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Date of Birth</label>
                      <div className="flex gap-2">
                        <select required name="dob_day" value={formData.dob_day} onChange={handleChange} className="w-1/3 bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20">
                          <option value="">Day</option>
                          {days.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                        <select required name="dob_month" value={formData.dob_month} onChange={handleChange} className="w-1/3 bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20">
                          <option value="">Month</option>
                          {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => (
                            <option key={m} value={i+1}>{m}</option>
                          ))}
                        </select>
                        <select required name="dob_year" value={formData.dob_year} onChange={handleChange} className="w-1/3 bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20">
                          <option value="">Year</option>
                          {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Seeking Grade</label>
                      <select required name="grade" value={formData.grade} onChange={handleChange} className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option value="">Select Grade</option>
                        <option value="Pre-KG">Pre-KG</option>
                        <option value="LKG">LKG</option>
                        <option value="UKG">UKG</option>
                        {Array.from({ length: 8 }, (_, i) => i + 1).map(g => (
                          <option key={g} value={`Grade ${g}`}>Grade {g}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-6">
                  <h4 className="font-bold text-slate-400 text-xs uppercase tracking-widest border-b border-slate-50 pb-2">Parent/Guardian Contact</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Email Address</label>
                      <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="guardian@example.com" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20"/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase">Phone Number</label>
                      <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 00000 00000" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase">Residential Address</label>
                    <textarea required name="address" value={formData.address} onChange={handleChange} rows="3" placeholder="Full residential address..." className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20"></textarea>
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="space-y-4">
                  <label className="text-xs font-bold text-slate-700 uppercase">Student Photo (Optional)</label>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-100 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition-all">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <span className="material-symbols-outlined text-slate-400 mb-2">cloud_upload</span>
                        <p className="text-xs text-slate-500">
                          {formData.photo ? formData.photo.name : 'Click to upload or drag and drop'}
                        </p>
                      </div>
                      <input name="photo" onChange={handleChange} type="file" className="hidden" accept="image/*" />
                    </label>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <span>Sending...</span>
                      <span className="material-symbols-outlined animate-spin">refresh</span>
                    </>
                  ) : (
                    <>
                      Submit Application
                      <span className="material-symbols-outlined">send</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 sm:py-24 border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20 items-center">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-headline font-black text-primary leading-tight">Beyond Excellence:<br/>Our Community</h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">Join a diverse community of learners, educators, and parents committed to global citizenship and academic rigor.</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden`}>
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                    </div>
                  ))}
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white bg-secondary-container flex items-center justify-center text-[10px] sm:text-xs font-bold text-primary">500+</div>
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-widest">Happy Parents & Students</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { val: '98%', label: 'Retention' },
                { val: '100%', label: 'Safety' },
                { val: '24/7', label: 'Support' },
                { val: '12:1', label: 'Ratio' }
              ].map((stat, idx) => (
                <div key={idx} className="p-4 sm:p-6 bg-surface-container rounded-xl flex flex-col justify-center">
                  <h5 className="text-primary font-bold text-2xl sm:text-3xl mb-1 tracking-tighter">{stat.val}</h5>
                  <p className="text-[0.65rem] sm:text-[0.7rem] uppercase font-bold text-on-surface-variant tracking-wider sm:tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
