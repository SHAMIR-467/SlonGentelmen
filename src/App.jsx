import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Star, Clock3, MapPin, ShieldCheck, Quote } from 'lucide-react'
import TopBar from './components/TopBar'
import BookingModal from './components/BookingModal'
import ThreeAccent from './components/ThreeAccent'
import Reveal from './components/Reveal'
import SectionHeading from './components/SectionHeading'
import Footer from './components/Footer'
import { services, barbers, gallery } from './data/siteData'

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', 'Hair', 'Beard', 'Skin', 'Packages']
  const filteredServices = activeCategory === 'All' ? services : services.filter(s => s.category === activeCategory)
  return (
    <div className="site-shell">
      <div className="announcement"><span>THE ART OF LOOKING WELL</span><span>NOW TAKING APPOINTMENTS <i>·</i> NEW YORK</span></div>
      <TopBar onBook={() => setBookingOpen(true)}/>
      <main>
        <section className="hero" id="home">
          <div className="hero-image"/>
          <div className="hero-shade"/>
          <div className="hero-content">
            <Reveal><span className="eyebrow eyebrow-light">A MODERN BARBERSHOP · EST. 2014</span></Reveal>
            <Reveal delay={.08}><h1>Make time<br/>for <em>yourself.</em></h1></Reveal>
            <Reveal delay={.16}><p>Considered grooming for the modern gentleman. Thoughtful service, exceptional craft, and a little time well spent.</p></Reveal>
            <Reveal delay={.24}><div className="hero-actions"><button className="button button-gold" onClick={() => setBookingOpen(true)}>Book an appointment <ArrowUpRight size={16}/></button><a className="text-link text-link-light" href="#services">Explore services <ArrowDown size={15}/></a></div></Reveal>
          </div>
          <div className="hero-side-note">CRAFTED WITH INTENTION <span>01 / 04</span></div>
          <ThreeAccent/>
          <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span>01 — 04</span></div>
        </section>

        <section className="intro section-pad">
          <Reveal><div className="intro-kicker"><span className="eyebrow">THE ATELIER STANDARD</span><span className="small-rule"/></div></Reveal>
          <Reveal delay={.08}><h2>More than a haircut.<br/><em>A better kind of ritual.</em></h2></Reveal>
          <Reveal delay={.15}><p>We believe the details make the difference. From the first consultation to the final brush, every visit is shaped around you, your style, and how you want to feel when you leave.</p></Reveal>
          <Reveal delay={.2}><a href="#story" className="text-link">Discover our approach <ArrowUpRight size={15}/></a></Reveal>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-topline"><SectionHeading eyebrow="THE MENU" title="A service for every side of you." copy="The essentials, elevated. Find your ritual and leave the rest to us."/></div>
          <div className="service-filters">{categories.map(c => <button key={c} className={activeCategory === c ? 'active' : ''} onClick={() => setActiveCategory(c)}>{c}</button>)}</div>
          <div className="service-grid">
            {filteredServices.map((s, i) => <Reveal key={s.id} delay={i * .06}><article className="service-card">
              <div className="service-image-wrap"><img src={s.image} alt={s.name} loading="lazy"/><span className="service-number">0{i + 1}</span><button aria-label={`Book ${s.name}`} onClick={() => setBookingOpen(true)} className="round-arrow"><ArrowUpRight/></button></div>
              <div className="service-meta"><span>{s.category} / {s.duration}</span><b>${s.price}</b></div>
              <h3>{s.name}</h3><p>{s.description}</p><button className="service-book" onClick={() => setBookingOpen(true)}>Book this service <ArrowUpRight size={14}/></button>
            </article></Reveal>)}
          </div>
          <div className="service-bottom"><span>NOT SURE WHAT TO BOOK?</span><button className="text-link" onClick={() => setBookingOpen(true)}>Let us help you choose <ArrowUpRight size={15}/></button></div>
        </section>

        <section className="story-section" id="story">
          <div className="story-photo"><img src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1500&q=90" alt="Warm, considered barbershop interior" loading="lazy"/><span className="photo-caption">A PLACE TO RESET · EST. 2014</span></div>
          <div className="story-copy"><Reveal><span className="eyebrow">OUR PHILOSOPHY</span><h2>Good work.<br/><em>Good people.</em><br/>Good energy.</h2><p>Atelier was built on a simple idea: a barbershop should feel like your place. A familiar chair, a thoughtful conversation, and people who care about getting the details right.</p><p>We pair traditional barbering with a modern approach to personal style, without the fuss.</p><a href="#team" className="text-link">Meet the team <ArrowUpRight size={15}/></a></Reveal></div>
        </section>

        <section className="benefits section-pad">
          <Reveal><SectionHeading eyebrow="THE EXPERIENCE" title="The details are the difference." copy="A considered experience from the moment you walk in."/></Reveal>
          <div className="benefit-grid">
            {[{icon:<ScissorsIcon/>,title:'Craft over shortcuts',copy:'Experienced barbers who take the time to get it right.'},{icon:<Clock3/>,title:'Your time matters',copy:'Thoughtful appointments, clear timings and no rush.'},{icon:<ShieldCheck/>,title:'The good stuff',copy:'Quality tools and considered products, chosen with care.'},{icon:<MapPin/>,title:'At your convenience',copy:'Visit the studio or book our at-home grooming service.'}].map((b,i)=><Reveal key={b.title} delay={i*.06}><div className="benefit-item"><div className="benefit-icon">{b.icon}</div><h3>{b.title}</h3><p>{b.copy}</p></div></Reveal>)}
          </div>
        </section>

        <section className="home-service">
          <div className="home-service-image"><img src="https://images.unsplash.com/photo-1593702295094-aea8c9c3cfd9?auto=format&fit=crop&w=1400&q=85" alt="Barber preparing grooming tools" loading="lazy"/></div>
          <div className="home-service-copy"><Reveal><span className="eyebrow eyebrow-light">ATELIER, WHEREVER YOU ARE</span><h2>Your place.<br/><em>Our craft.</em></h2><p>Prefer to stay in? Our at-home service brings the Atelier experience to your door. Choose your service, pick a time, and tell us where to meet you.</p><button className="button button-gold" onClick={() => setBookingOpen(true)}>Book at-home service <ArrowUpRight size={16}/></button><span className="home-note">AVAILABLE IN SELECT AREAS · TRAVEL FEE MAY APPLY</span></Reveal></div>
        </section>

        <section className="team-section section-pad" id="team">
          <SectionHeading eyebrow="THE HANDS BEHIND THE CRAFT" title="Good people. Great hands." copy="Meet the people who make every visit feel personal."/>
          <div className="team-grid">{barbers.map((b,i)=><Reveal key={b.name} delay={i*.08}><article className="barber-card"><div className="barber-photo"><img src={b.image} alt={b.name} loading="lazy"/><span>0{i+1}</span></div><div className="barber-info"><div><h3>{b.name}</h3><p>{b.role}</p></div><span>{b.years}</span></div></article></Reveal>)}</div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-heading"><SectionHeading eyebrow="THE ATELIER LOOK" title="A closer look." copy="A few moments, details and finishes from the studio."/></div>
          <div className="gallery-grid">{gallery.map((img,i)=><Reveal key={img} delay={i*.06}><div className={`gallery-item gallery-item-${i+1}`}><img src={img} alt={`Atelier grooming detail ${i+1}`} loading="lazy"/></div></Reveal>)}</div>
        </section>

        <section className="testimonial-section">
          <Reveal><span className="eyebrow eyebrow-light">KIND WORDS</span><Quote className="quote-icon"/><h2>“The best hour of my week.<br/><em>Every single time.</em>”</h2><p>JAMES R. <span>·</span> ATELIER CLIENT</p><div className="stars"><Star/><Star/><Star/><Star/><Star/></div></Reveal>
        </section>

        <section className="booking-cta section-pad"><div><span className="eyebrow">YOUR CHAIR IS WAITING</span><h2>A little time,<br/><em>well spent.</em></h2></div><button className="button button-dark" onClick={() => setBookingOpen(true)}>Find your appointment <ArrowUpRight size={16}/></button></section>
      </main>
      <Footer onBook={() => setBookingOpen(true)}/>
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)}/>
    </div>
  )
}

function ScissorsIcon() { return <span className="scissors-symbol">✂</span> }

export default App
