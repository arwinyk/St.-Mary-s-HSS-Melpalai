import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "What are the school's operating hours?",
      answer: "Our administrative office is open from Monday to Saturday, 8:30 AM to 4:30 PM. Academic classes typically run from 9:00 AM to 3:30 PM."
    },
    {
      question: "Is transportation provided?",
      answer: "Yes, we have a fleet of secure, air-conditioned buses covering major residential areas within a 20km radius of the campus. All buses are equipped with GPS tracking."
    },
    {
      question: "What is the age criteria for admissions?",
      answer: "We welcome students from Pre-Kindergarten (ages 3-4) through Grade 12 (ages 17-18), offering a complete K-12 education journey within a single institution."
    },
    {
      question: "Is there a virtual tour option?",
      answer: "Absolutely! We offer virtual campus tours for families who cannot visit in person. Please use the contact form above or call our admissions office to schedule a personalized virtual walkthrough."
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        createdAt: serverTimestamp()
      });
      setIsSuccess(true);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("There was an error sending your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary py-20 px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="inline-block py-1 px-3 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-on-primary-container">Get in Touch</span>
          <h1 className="text-4xl md:text-6xl font-headline font-black tracking-tight">We're Here to<br/><span className="text-secondary-container">Help You</span></h1>
          <p className="text-blue-100 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">Have questions about our curriculum, admissions, or campus life? Reach out to our dedicated team today.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-50 lift-on-hover">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">location_on</span>
              </div>
              <h4 className="font-headline font-bold text-xl text-primary mb-2">Visit Us</h4>
              <p className="text-slate-600 text-sm leading-relaxed">Melpalai,<br/>Tamil Nadu, India.</p>
              <a href="https://share.google/rMdi35uqHjp5Wmt0W" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-secondary font-bold text-xs uppercase tracking-widest">Get Directions</a>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-50 lift-on-hover">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-amber-600">call</span>
              </div>
              <h4 className="font-headline font-bold text-xl text-primary mb-2">Call Us</h4>
              <a href="tel:04651284682" className="text-slate-600 text-sm leading-relaxed hover:text-primary transition-colors block">04651 284 682</a>
              <p className="mt-2 text-xs text-slate-400 font-medium">Mon-Sat, 8:30 AM - 4:30 PM</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-50 lift-on-hover">
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-purple-600">mail</span>
              </div>
              <h4 className="font-headline font-bold text-xl text-primary mb-2">Email Us</h4>
              <a href="mailto:stmarysmelpalai@gmail.com" className="text-slate-600 text-sm leading-relaxed hover:text-primary transition-colors block">stmarysmelpalai@gmail.com</a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-2xl shadow-primary/5 p-8 md:p-12 border border-slate-50">
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-green-600 text-4xl">check_circle</span>
                </div>
                <h3 className="text-3xl font-headline font-bold text-primary">Message Sent!</h3>
                <p className="text-slate-600 max-w-md">Thank you for reaching out. We have received your message and will get back to you shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-headline font-bold text-primary mb-8">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                      <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="Your Name" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                      <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="email@example.com" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"/>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                    <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91 00000 00000" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Message</label>
                    <textarea required name="message" value={formData.message} onChange={handleChange} rows="5" placeholder="How can we help you?" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"></textarea>
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <span>Sending...</span>
                        <span className="material-symbols-outlined animate-spin">refresh</span>
                      </>
                    ) : (
                      <>
                        Send Message
                        <span className="material-symbols-outlined">send</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* FAQs */}
        <section className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-black text-primary mb-4">Frequently Asked Questions</h2>
            <div className="w-12 h-1 bg-amber-500 mx-auto rounded-full"></div>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between font-headline font-bold text-primary hover:bg-slate-50 transition-colors"
                >
                  {faq.question}
                  <motion.span 
                    animate={{ rotate: openFaq === idx ? 180 : 0 }}
                    className="material-symbols-outlined text-slate-400"
                  >
                    expand_more
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed text-sm md:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
