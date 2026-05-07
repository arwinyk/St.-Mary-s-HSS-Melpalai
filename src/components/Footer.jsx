import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-50 w-full rounded-t-[3rem] mt-4">
      <div className="w-full py-16 px-6 md:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <span className="font-headline font-black text-3xl text-blue-900 mb-6 block uppercase">St. Mary's School</span>
          <p className="text-slate-600 text-sm leading-relaxed mb-6">Excellence in Education, Rooted in Values.</p>
          <div className="flex flex-col gap-3">
            <a href="mailto:stmarysmelpalai@gmail.com" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-sm">mail</span>
              <span className="text-sm">stmarysmelpalai@gmail.com</span>
            </a>
            <a href="tel:04651284682" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-sm">call</span>
              <span className="text-sm">04651 284 682</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="/about">About Us</Link></li>
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="/academics">Academics</Link></li>
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="/admissions">Admissions</Link></li>
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-6 uppercase text-xs tracking-widest">Legal</h4>
          <ul className="space-y-4">
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="#">Privacy Policy</Link></li>
            <li><Link className="text-slate-600 text-sm hover:text-blue-700 underline transition-all" to="#">Terms of Service</Link></li>
          </ul>
          <div className="mt-6">
            <h4 className="font-bold text-blue-900 mb-4 uppercase text-xs tracking-widest">Visit Us</h4>
            <address className="not-italic text-sm text-slate-600 leading-relaxed">Melpalai,<br/>Tamil Nadu,<br/>India.</address>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-6 uppercase text-xs tracking-widest">Admissions</h4>
          <Link to="/admissions" className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold text-sm shadow-md hover:shadow-lg transition-all">
            Submit Application
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 border-t border-outline-variant/10 text-center">
        <p className="font-body text-sm leading-relaxed text-slate-500">© 2026 St. Mary's Higher Secondary School Melpalai. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
