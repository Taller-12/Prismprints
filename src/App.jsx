import React, { useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Menu, X, Play, Check, ShieldCheck,
  Layers3, Droplets, Sparkles, Factory, PackageCheck, Clock3,
  Instagram, Facebook, Mail, Phone, MapPin, ChevronDown
} from 'lucide-react';

const services = [
  { n:'01', icon:Droplets, title:'Shrink Sleeve Labels', text:'360° branding that wraps your product in colour, clarity and shelf appeal.', tags:['Full-body sleeves','Tamper-evident options','Custom finishes'] },
  { n:'02', icon:Layers3, title:'Product Labels', text:'Sharp, durable labels that keep your brand looking its best from shelf to hand.', tags:['Product labels','Custom sizes','Finishing options'] },
  { n:'03', icon:PackageCheck, title:'Custom Packaging', text:'Thoughtful print solutions built around your product, audience and production needs.', tags:['Bespoke formats','Brand consistency','Production support'] }
];

const industries = [
  { name:'Food & Beverage', detail:'Make every product impossible to overlook.', image:'https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=1000&q=85' },
  { name:'Beauty & Personal Care', detail:'Packaging with the same care as what is inside.', image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85' },
  { name:'Industrial & Household', detail:'Durable presentation for products that work hard.', image:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', company:'', service:'Shrink sleeve labels', details:'' });
  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(`Hello Prism Prints,\n\nI'd like to request a quote.\n\nName: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nService: ${form.service}\nProject details: ${form.details}`);
    window.location.href = `mailto:hello@prismprints.co.ke?subject=Prism%20Prints%20Quote%20Request&body=${body}`;
    setSent(true);
  };

  return <>
    <div className="announcement"><span className="live-dot" /> PACKAGING THAT WORKS AS HARD AS YOUR BRAND <span className="announce-right">KENYA · BUILT FOR BRANDS</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><i/><i/><i/></span><span>PRISM<span className="brand-light">PRINTS</span><small>PRINT. PACK. IMPRESS.</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#services" onClick={closeMenu}>What we do</a><a href="#industries" onClick={closeMenu}>Industries</a><a href="#approach" onClick={closeMenu}>Our approach</a><a href="#work" onClick={closeMenu}>Our work</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={16}/></a>
      </nav>
      <button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="eyebrow"><span/> PRECISION PRINTING. POWERFUL PRESENCE.</div>
          <h1>Your product<br/>deserves a <em>second look.</em></h1>
          <p className="hero-copy">We turn packaging into a reason to pick your product up. Precision shrink sleeves and print solutions made to move your brand forward.</p>
          <div className="hero-actions"><a className="button button-bright" href="#contact">Let's make it stand out <ArrowUpRight size={18}/></a><a className="text-link" href="#services">Explore our capabilities <ArrowRight size={17}/></a></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={19}/></div><span><b>Made for the real world</b><small>Quality-focused printing from brief to finish.</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <img className="hero-product" src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1100&q=90" alt="Bottled beverage product packaging" />
          <div className="visual-label"><span className="label-line"/> THE POWER OF PRESENTATION <b>360°</b></div>
          <div className="floating-note"><Sparkles size={16}/><span>Stand out<br/><b>on every shelf.</b></span></div>
        </div>
        <div className="hero-bottom"><span>01 / 04 — BRAND IMPACT</span><span>SCROLL TO EXPLORE <span className="scroll-line"/></span></div>
      </section>

      <section className="intro section-pad">
        <div className="section-kicker">01 — THE PRISM DIFFERENCE</div>
        <div className="intro-grid"><h2>Good packaging<br/>gets noticed.<br/><em>Great packaging</em><br/>gets remembered.</h2><div className="intro-copy"><p className="large-copy">Your packaging is often the first conversation your brand has with a customer. Make it count.</p><p>At Prism Prints, we specialise in precision shrink sleeve solutions for food, beverage, cosmetics and industrial brands. We bring together durable materials, vibrant printing and consistent quality to help products show up with confidence.</p><a className="under-link" href="#approach">The way we work <ArrowUpRight size={17}/></a></div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head"><div><div className="section-kicker">02 — WHAT WE DO</div><h2>Print solutions.<br/><em>Brand elevation.</em></h2></div><p>From the first idea to the finished pack, we help you find the right print solution for your product.</p></div>
        <div className="service-grid">{services.map((s)=><article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / CAPABILITY</span><s.icon size={25}/></div><h3>{s.title}</h3><p>{s.text}</p><ul>{s.tags.map(t=><li key={t}><Check size={14}/>{t}</li>)}</ul><a href="#contact" aria-label={`Enquire about ${s.title}`} className="circle-link"><ArrowUpRight size={19}/></a></article>)}</div>
      </section>

      <section className="industries section-pad" id="industries">
        <div className="section-kicker">03 — WHO WE WORK WITH</div><div className="industry-heading"><h2>Different industries.<br/><em>One high standard.</em></h2><p>Packaging challenges are different. Our commitment to precision stays the same.</p></div>
        <div className="industry-grid">{industries.map((item,i)=><article className="industry-card" key={item.name}><img src={item.image} alt={item.name}/><div className="industry-overlay"/><div className="industry-number">0{i+1}</div><div className="industry-info"><h3>{item.name}</h3><p>{item.detail}</p><a href="#contact">Talk to our team <ArrowUpRight size={16}/></a></div></article>)}</div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="approach-image"><img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85" alt="Modern printing and production equipment"/><div className="image-caption"><Factory size={18}/> PRECISION IN EVERY PROCESS</div></div>
        <div className="approach-content"><div className="section-kicker">04 — OUR APPROACH</div><h2>Details matter.<br/><em>We make them count.</em></h2><p>Strong packaging starts long before the final print. We pay attention to the details that help your packaging perform and your brand stay consistent.</p><div className="approach-points"><div><span>01</span><section><b>Understand the brief</b><small>We start with your product, goals and practical requirements.</small></section></div><div><span>02</span><section><b>Get the details right</b><small>We focus on material, colour, fit and print quality.</small></section></div><div><span>03</span><section><b>Deliver with consistency</b><small>A quality-focused process from artwork approval to finished packaging.</small></section></div></div><a className="button button-outline" href="#contact">Discuss your project <ArrowUpRight size={17}/></a></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-head"><div><div className="section-kicker">05 — THE WORK</div><h2>Made to be<br/><em>picked up.</em></h2></div><p>Every product has a story. The right packaging helps it get noticed. This space is ready for Prism Prints' real project photography and production videos.</p></div>
        <div className="work-feature"><img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1600&q=90" alt="Beverage bottles arranged for packaging presentation"/><div className="work-feature-overlay"/><div className="work-feature-copy"><span>PACKAGING IN FOCUS / 001</span><h3>Make the first<br/>impression count.</h3><a href="#contact">Create something memorable <ArrowUpRight size={17}/></a></div><div className="work-side-note">YOUR BRAND. YOUR BOTTLE. YOUR MOMENT.</div></div>
        <div className="video-note"><div className="play-icon"><Play size={18} fill="currentColor"/></div><div><b>Behind the print</b><p>Production films and customer project showcases will live here. Add your approved workshop footage and client videos to bring this section to life.</p></div><span className="coming-soon">VIDEO SHOWCASE</span></div>
      </section>

      <section className="cta-band"><div className="cta-glow"/><div className="section-kicker">06 — YOUR NEXT BIG THING STARTS HERE</div><h2>Let's put your<br/><em>brand in the spotlight.</em></h2><p>Tell us what you're creating. We'll help you explore the right print solution.</p><a className="button button-bright" href="#contact">Start a conversation <ArrowUpRight size={18}/></a></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-info"><div className="section-kicker">07 — GET IN TOUCH</div><h2>Have a product<br/>in mind? <em>Let's talk.</em></h2><p>Share a few details about your project and we'll get the conversation started.</p><div className="contact-detail"><Mail size={18}/><span><small>EMAIL</small><b>hello@prismprints.co.ke</b></span></div><div className="contact-detail"><Phone size={18}/><span><small>PHONE / WHATSAPP</small><b>Contact details to be added</b></span></div><div className="contact-detail"><MapPin size={18}/><span><small>LOCATION</small><b>Kenya</b></span></div></div>
        <form className="quote-form" onSubmit={submit}><div className="form-title"><span>PROJECT ENQUIRY</span><span>LET'S GET STARTED <ArrowUpRight size={14}/></span></div><div className="form-row"><label>Your name<input name="name" required value={form.name} onChange={update} placeholder="e.g. Alex Mwangi"/></label><label>Email address<input name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com"/></label></div><label>Company name <span className="optional">(optional)</span><input name="company" value={form.company} onChange={update} placeholder="Your business"/></label><label>What do you need?<select name="service" value={form.service} onChange={update}><option>Shrink sleeve labels</option><option>Product labels</option><option>Custom packaging</option><option>Other print solution</option></select></label><label>Tell us about your project<textarea name="details" rows="4" value={form.details} onChange={update} placeholder="Product type, quantity, sizes, timeline..."/></label><button className="button button-bright form-submit" type="submit">Send project enquiry <ArrowUpRight size={18}/></button><small className="form-foot">Your email app will open with your enquiry ready to send.</small>{sent&&<p className="form-success">Your email draft is ready. Send it from your email app to complete the enquiry.</p>}</form>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><i/><i/><i/></span><span>PRISM<span className="brand-light">PRINTS</span><small>PRINT. PACK. IMPRESS.</small></span></a><p>Precision in every print. Impact in every package.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} PRISM PRINTS. ALL RIGHTS RESERVED.</span><span>BUILT FOR BRANDS WITH SOMETHING TO SAY.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </>;
}

export default App;