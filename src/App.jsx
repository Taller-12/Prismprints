import React, { useState } from 'react';
import {
  ArrowUpRight, ArrowRight, Menu, X, Check, ShieldCheck, Package,
  Droplets, Shirt, Tags, Coffee, Layers3, Play, Instagram, Facebook,
  Mail, Phone, MapPin, Sparkles, ChevronRight
} from 'lucide-react';

const services = [
  { icon:Droplets, title:'Nylon shrink sleeve labels', desc:'Full-body product branding with vibrant colour and a clean, shelf-ready finish for bottles and containers.', items:['Standard MOQ: 30,000 pieces','Compulsory origination cylinder: KSh 15,000 per logo colour','Bottles, containers and custom artwork'] },
  { icon:Tags, title:'Product stickers & labels', desc:'Professional labels for products, packaging and everyday brand identification.', items:['Waterproof stickers','Non-waterproof stickers','Custom shapes and sizes'] },
  { icon:Shirt, title:'T-shirts & hoodies', desc:'Put your identity on apparel with custom printed clothing for teams, events and businesses.', items:['Branded T-shirts','Custom hoodies','Staff and promotional wear'] },
  { icon:Coffee, title:'Food & pouch packaging', desc:'Printed flexible packaging that helps your products look ready for the shelf.', items:['Tea, sugar and rice pouches','Snack wrappers','Custom printed pouches'] },
  { icon:Package, title:'Soap & product wrappers', desc:'Packaging solutions for household, personal-care and everyday consumer products.', items:['Bar soap wrappers','Product wraps','Custom packaging formats'] },
  { icon:Layers3, title:'Custom print projects', desc:'Have a specific product or packaging idea? Let’s work out the right print solution.', items:['Business and promotional print','Custom branding','Project-based production'] }
];

const showcase = [
  { title:'Beverage & bottle branding', detail:'Shrink sleeves · Product labels', image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1000&q=85' },
  { title:'Food & pantry packaging', detail:'Tea · Sugar · Rice · Snacks', image:'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=85' },
  { title:'Branded apparel', detail:'T-shirts · Hoodies · Team wear', image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85' },
  { title:'Product labels', detail:'Waterproof · Non-waterproof', image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:'', email:'', company:'', service:'Shrink sleeve labels', quantity:'', details:'' });
  const closeMenu = () => setMenuOpen(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const message = encodeURIComponent(`Hello Prism Prints, I'd like to request a quote.\\n\\nName: ${form.name}\\nEmail: ${form.email || 'Not provided'}\\nCompany: ${form.company || 'Not provided'}\\nService: ${form.service}\\nQuantity: ${form.quantity || 'Not specified'}\\nProject details: ${form.details || 'Please contact me to discuss.'}`);
    window.open(`https://wa.me/254741537213?text=${message}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return <>
    <div className="topline"><span className="top-dot"/> PRINT & PACKAGING SOLUTIONS <span className="topline-right">KENYA · MADE FOR YOUR BRAND</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-symbol"><i/><i/><i/></span><span>PRISM<span className="brand-light">PRINTS</span><small>PRINT. PACK. IMPRESS.</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#services" onClick={closeMenu}>Services</a><a href="#solutions" onClick={closeMenu}>What we print</a><a href="#work" onClick={closeMenu}>Our work</a><a href="#about" onClick={closeMenu}>Why Prism</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Request a quote <ArrowUpRight size={16}/></a>
      </nav>
      <button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> PRINTING THAT PUTS YOUR BRAND FORWARD</div>
          <h1>Make your product<br/>impossible to <em>ignore.</em></h1>
          <p>From eye-catching shrink sleeves and product labels to branded apparel and flexible food packaging — Prism Prints helps businesses show up professionally.</p>
          <div className="hero-actions"><a className="btn btn-lime" href="#contact">Get a quote <ArrowUpRight size={18}/></a><a className="link-arrow" href="#services">Explore our services <ArrowRight size={17}/></a></div>
          <div className="hero-trust"><ShieldCheck size={20}/><span><b>One print partner. More ways to grow.</b><small>Packaging, labels and branded apparel under one roof.</small></span></div>
        </div>
        <div className="hero-art">
          <div className="hero-glow"/><img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=90" alt="Bottled product packaging inspiration"/>
          <div className="hero-stamp"><span>YOUR BRAND</span><b>ON THE<br/>SHELF.</b><small>MAKE IT COUNT.</small></div>
          <div className="hero-caption"><span/> PACKAGING · LABELS · APPAREL</div>
        </div>
        <div className="hero-foot"><span>PRISM PRINTS / PRINT WITH PURPOSE</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro section-pad">
        <div className="kicker">01 / WHO WE ARE</div><div className="intro-grid"><h2>Good printing<br/>does more than<br/><em>look good.</em></h2><div><p className="intro-lead">It helps customers notice you, trust your product and remember your brand.</p><p>Prism Prints delivers practical, professional print solutions for businesses, product makers, retailers, events and growing brands. Whether you’re launching a product or refreshing your packaging, we help bring your ideas to life.</p><a className="dark-link" href="#contact">Let's discuss your project <ArrowUpRight size={17}/></a></div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head"><div><div className="kicker">02 / OUR SERVICES</div><h2>Everything your brand<br/>needs to <em>stand out.</em></h2></div><p>Explore our core print and packaging services. Tell us what you need and we’ll help you plan the right solution.</p></div>
        <div className="service-grid">{services.map((s,i)=><article className="service-card" key={s.title}><div className="service-top"><span>0{i+1} / SERVICE</span><s.icon size={25}/></div><h3>{s.title}</h3><p>{s.desc}</p><ul>{s.items.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><a href="#contact" className="service-link">Enquire about this service <ArrowUpRight size={16}/></a></article>)}</div>
      </section>

      <section className="solutions section-pad" id="solutions">
        <div className="kicker">03 / WHAT WE PRINT</div><div className="solutions-head"><h2>From the bottle<br/>to the <em>shop shelf.</em></h2><p>We work across different products and industries — helping your packaging and apparel carry a consistent, confident brand identity.</p></div>
        <div className="solution-list"><div><span>01</span><b>Beverage & bottled products</b><small>Shrink sleeves and bottle labels</small><ChevronRight/></div><div><span>02</span><b>Food & pantry products</b><small>Tea, sugar, rice pouches and snack wrappers</small><ChevronRight/></div><div><span>03</span><b>Household & personal care</b><small>Bar soap wrappers and product labels</small><ChevronRight/></div><div><span>04</span><b>Businesses, teams & events</b><small>Printed T-shirts, hoodies and branded apparel</small><ChevronRight/></div><div><span>05</span><b>Retail & product brands</b><small>Waterproof and non-waterproof stickers</small><ChevronRight/></div></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-head"><div><div className="kicker">04 / THE POSSIBILITIES</div><h2>Give your brand<br/>a better <em>finish.</em></h2></div><p>A snapshot of the product categories we support. Our customer project gallery will feature approved Prism Prints photos and production videos.</p></div>
        <div className="showcase-grid">{showcase.map((item,i)=><article className="showcase-card" key={item.title}><img src={item.image} alt={item.title}/><div className="showcase-shade"/><div className="showcase-index">0{i+1}</div><div className="showcase-copy"><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
        <div className="production-heading"><div><div className="kicker">BEHIND THE SCENES</div><h3>Inside the <em>Print Room.</em></h3><p>Real production footage from Prism Prints customer projects — from the printing process to the finished printed material.</p></div><span className="production-label"><span/> CUSTOMER PROJECTS</span></div>
        <div className="video-grid">
          <article className="video-card"><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/wvi8NEDKO2E" title="Prism Prints — Printing in production" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="video-caption"><span>01 / THE PROCESS</span><h3>Printing in production</h3><p>A look inside the printing process and production run.</p><a href="https://youtube.com/shorts/wvi8NEDKO2E" target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight size={15}/></a></div></article>
          <article className="video-card"><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/uRfab13UtJQ" title="Prism Prints — Finished printed material" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div><div className="video-caption"><span>02 / THE RESULT</span><h3>Finished printed material</h3><p>A closer look at the printed packaging material.</p><a href="https://youtube.com/shorts/uRfab13UtJQ" target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight size={15}/></a></div></article>
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-visual"><img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=85" alt="Printing production equipment"/><div className="about-tag"><Sparkles size={18}/> QUALITY IN EVERY DETAIL</div></div>
        <div className="about-copy"><div className="kicker">05 / WHY PRISM PRINTS</div><h2>Your brand deserves<br/>a <em>reliable partner.</em></h2><p>We know your packaging and branded materials represent your business. That’s why we focus on understanding the brief, getting the details right and delivering work you can be proud to put your name on.</p><div className="about-points"><div><span>01</span><section><b>Solutions for different needs</b><small>From labels and sleeves to apparel and flexible packaging.</small></section></div><div><span>02</span><section><b>Attention to the details</b><small>We consider your product, artwork, material and intended use.</small></section></div><div><span>03</span><section><b>A clear project process</b><small>Discuss your requirements, confirm the details and move to production.</small></section></div></div><a className="btn btn-outline" href="#contact">Work with Prism Prints <ArrowUpRight size={17}/></a></div>
      </section>

      <section className="cta-band"><div className="kicker">YOUR NEXT PROJECT STARTS HERE</div><h2>Let’s make something<br/><em>worth noticing.</em></h2><p>Tell us what you want to print. We’ll help you take the next step.</p><a className="btn btn-dark" href="#contact">Request your quote <ArrowUpRight size={18}/></a></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-info"><div className="kicker">06 / CONTACT PRISM PRINTS</div><h2>Ready when<br/><em>you are.</em></h2><p>Send us your requirements for a quote. The more detail you share, the better we can understand your project.</p><div className="contact-detail"><Mail size={18}/><span><small>EMAIL</small><b>hello@prismprints.co.ke</b></span></div><div className="contact-detail"><Phone size={18}/><span><small>WHATSAPP / CALL</small><b>+254 741 537 213</b></span></div><div className="contact-detail"><MapPin size={18}/><span><small>SERVING</small><b>Kenya</b></span></div><div className="contact-note">For a faster quotation, include your product, size, material, quantity and artwork if available.</div></div>
        <form className="quote-form" onSubmit={submit}><div className="form-title"><span>PROJECT ENQUIRY</span><span>LET'S GET STARTED <ArrowUpRight size={14}/></span></div><div className="form-row"><label>Your name<input name="name" required value={form.name} onChange={update} placeholder="Your full name"/></label><label>Email address <span className="optional">(optional)</span><input name="email" type="email" value={form.email} onChange={update} placeholder="you@company.com"/></label></div><label>Business / company <span className="optional">(optional)</span><input name="company" value={form.company} onChange={update} placeholder="Your business name"/></label><label>What would you like printed?<select name="service" value={form.service} onChange={update}><option>Shrink sleeve labels</option><option>Waterproof stickers / labels</option><option>Non-waterproof stickers / labels</option><option>T-shirts</option><option>Hoodies</option><option>Tea, sugar or rice pouches</option><option>Bar soap wrappers</option><option>Snack wrappers</option><option>Other custom print project</option></select></label><label>Estimated quantity <span className="optional">(if known)</span><input name="quantity" value={form.quantity} onChange={update} placeholder="e.g. 5,000 pieces"/></label><label>Project details<textarea name="details" rows="4" value={form.details} onChange={update} placeholder="Product, dimensions, material, colours, deadline or anything else we should know..."/></label><button className="btn btn-lime form-submit" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={18}/></button><small className="form-foot">WhatsApp will open with your project details ready to send to Prism Prints.</small>{sent&&<p className="form-success">Your WhatsApp enquiry is prepared. Send the message in WhatsApp to complete the request.</p>}</form>
      </section>
    </main>
    <a href="https://wa.me/254741537213?text=Hello%20Prism%20Prints%2C%20I%27d%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer" aria-label="Chat with Prism Prints on WhatsApp" style={{position:'fixed',right:'22px',bottom:'22px',zIndex:1000,display:'flex',alignItems:'center',gap:'9px',padding:'14px 18px',borderRadius:'999px',background:'#25D366',color:'#07110a',fontWeight:800,textDecoration:'none',boxShadow:'0 8px 28px rgba(0,0,0,.28)'}}><Phone size={19}/> WhatsApp us</a>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-symbol"><i/><i/><i/></span><span>PRISM<span className="brand-light">PRINTS</span><small>PRINT. PACK. IMPRESS.</small></span></a><p>Professional printing and packaging solutions for growing brands.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} PRISM PRINTS. ALL RIGHTS RESERVED.</span><span>PRINT. PACK. IMPRESS.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </>;
}
export default App;
