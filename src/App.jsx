import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'
import BookingModal from './components/BookingModal'
import './styles.css'

const walkFilm = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261216_084447_3bbaa061-ffaa-47af-b573-8e48391b3571.mp4'
const chairFilm = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261216_084449_c9b2a33a-5a71-44e2-b94c-ac8a12eb23c4.mp4'
const streetImage = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261216_083718_c8524a81-d2b0-4a54-85db-53b3a2b15cec.png&w=1344&q=85'
const storyImage = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261216_071326_00ec99b9-b53f-4f94-a50b-c5d0f9f9551e.png&w=1120&q=85'
const portraits = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261216_071314_2a52c290-db5f-4d07-8388-a64048ba0516.png&w=896&q=85'
const offers = [
  ['01', 'The signature cut', 'A considered cut, tailored to you and finished with a hot towel.', '$45', 'Hair'],
  ['02', 'Skin fade', 'A clean blend, precise detailing and a finish that holds its shape.', '$30', 'Hair'],
  ['03', 'Beard trim', 'Thoughtful shaping, a warm towel and a close, comfortable finish.', '$20', 'Beard'],
  ['04', 'Hot towel shave', 'A classic straight-razor shave, unhurried and done properly.', '$25', 'Shave'],
]
const priceSets = [
  { title: 'THE DAILY', names: ['Haircut', 'Skin fade', 'Beard trim', 'Hot towel shave', 'Haircut + beard'], prices: [45, 30, 20, 25, 15], total: 135 },
  { title: 'THE STANDARD', names: ['Haircut', 'Skin fade', 'Beard trim', 'Hot towel shave', 'Haircut + beard'], prices: [50, 35, 20, 25, 15], total: 145 },
  { title: 'THE FULL RITUAL', names: ['Haircut', 'Skin fade', 'Beard trim', 'Hot towel shave', 'Haircut + beard'], prices: [55, 40, 25, 30, 15], total: 165 },
]

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [lightNav, setLightNav] = useState(false)
  const heroTrack = useRef(null)
  const walkVideo = useRef(null)
  const chairVideo = useRef(null)
  const priceRefs = useRef([])
  const [prints, setPrints] = useState([0, 0, 0])

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight
        const track = heroTrack.current
        if (track) {
          const rect = track.getBoundingClientRect()
          const distance = Math.max(1, track.offsetHeight - vh)
          const p = Math.min(1, Math.max(0, -rect.top / distance))
          setProgress(p)
          const v = walkVideo.current
          if (v?.duration && Number.isFinite(v.duration)) {
            const walkP = Math.min(1, p / .76)
            if (Math.abs(v.currentTime - walkP * v.duration) > .08) v.currentTime = walkP * v.duration
          }
          const idle = chairVideo.current
          const showIdle = p > .75
          if (idle) {
            idle.style.opacity = showIdle ? String(Math.min(1, (p - .75) * 14)) : '0'
            if (showIdle && idle.paused) idle.play().catch(() => {})
            if (!showIdle && !idle.paused) idle.pause()
          }
        }
        const sheet = document.querySelector('.editorial-sheet')
        if (sheet) setLightNav(sheet.getBoundingClientRect().top < 66)
        setPrints(priceRefs.current.map(el => {
          if (!el) return 0
          const r = el.getBoundingClientRect()
          return Math.max(0, Math.min(1, (vh * .92 - r.top) / (vh * .55)))
        }))
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-active', menuOpen)
    return () => document.body.classList.remove('menu-active')
  }, [menuOpen])

  const book = () => { setMenuOpen(false); setBookingOpen(true) }
  const jump = (id, price = false) => {
    setMenuOpen(false)
    if (price) window.setTimeout(() => priceRefs.current[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80)
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return <div className="site-shell atelier-walk">
    <div className="announcement"><span>THE ART OF LOOKING WELL</span><span>NOW TAKING APPOINTMENTS <i>·</i> NEW YORK</span></div>
    <header className={`header walk-nav ${lightNav ? 'nav-light' : ''}`}>
      <div className="walk-nav-left">
        <button className={`walk-menu-button ${menuOpen ? 'is-open' : ''}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
        <button className="walk-book-link" onClick={book}>BOOK NOW <ArrowUpRight size={15}/></button>
      </div>
      <a className="walk-wordmark" href="#home" aria-label="Salon Gentlemen home">SALON GENTLEMEN</a>
    </header>
    <div className={`walk-menu-overlay ${menuOpen ? 'menu-visible' : ''}`} aria-hidden={!menuOpen}>
      <nav>{[['Our story', 'story'], ['Services', 'services'], ['Prices', 'prices']].map(([label, id], i) => <button style={{ '--item': i }} key={id} onClick={() => jump(id, id === 'prices')}>{label}<ArrowUpRight/></button>)}</nav>
      <p>CONSIDERED GROOMING · NEW YORK</p>
    </div>
    <main>
      <section className="walk-track" id="home" ref={heroTrack}>
        <div className="walk-stage">
          <img className="walk-poster" src={streetImage} alt="Salon Gentlemen, warmly lit on a city street"/>
          <video ref={walkVideo} className="walk-film" src={walkFilm} poster={streetImage} muted playsInline preload="metadata" aria-hidden="true"/>
          <video ref={chairVideo} className="chair-film" src={chairFilm} muted playsInline loop preload="metadata" aria-hidden="true"/>
          <div className="walk-vignette"/>
          <div className="walk-cue" style={{ opacity: Math.max(0, 1 - progress / .06) }}><span>SCROLL TO STEP INSIDE</span><ArrowDown size={18}/></div>
          <div className={`chair-payoff ${progress > .74 ? 'payoff-visible' : ''}`}>
            <p>Your chair is ready.</p>
            <div><button className="button button-gold" onClick={book}>Book now <ArrowUpRight size={15}/></button><button className="walk-ghost" onClick={() => jump('prices', true)}>See prices</button><button className="walk-ghost" onClick={() => jump('story')}>Our story</button></div>
          </div>
          <span className="walk-index">NEW YORK <i>·</i> EST. 2014</span>
        </div>
      </section>
      <div className="editorial-sheet">
        <section className="walk-story" id="story">
          <div className="walk-story-copy"><span className="serif-kicker">Our story</span><h1>GOOD WORK.<br/>GOOD PEOPLE.<br/><em>GOOD ENERGY.</em></h1><p>Since 2014, Salon Gentlemen has been a home for classic barbering and considered grooming. Built on craft, community and modern tradition, we keep things simple: great service, properly done.</p><button className="button button-dark" onClick={book}>Book an appointment <ArrowUpRight size={15}/></button></div>
          <div className="walk-story-image"><img src={storyImage} alt="A barber taking care with a straight razor" loading="lazy"/><span>A PLACE TO RESET · EST. 2014</span></div>
        </section>
        <section className="walk-services" id="services">
          <div className="walk-section-heading"><span className="eyebrow">THE ATELIER STANDARD</span><h2>THE DETAILS<br/>MAKE THE DIFFERENCE.</h2><p>The essentials, elevated. Find your ritual and leave the rest to us.</p></div>
          <div className="walk-service-grid">{offers.map((s, i) => <article className="walk-service-card" key={s[0]}><div className="walk-service-photo" style={{ backgroundImage: `url("${portraits}")`, backgroundPosition: `${i % 2 ? 100 : 0}% ${i > 1 ? 100 : 0}%` }}><span>{s[0]}</span></div><div className="walk-service-meta"><span>{s[4]} / 45 MIN</span><b>{s[3]}</b></div><h3>{s[1]}</h3><p>{s[2]}</p><button onClick={book}>Reserve this service <ArrowUpRight size={14}/></button></article>)}</div>
        </section>
        <section className="walk-prices" id="prices">
          <div className="walk-price-heading"><div><span className="eyebrow">THE MENU</span><h2>OUR PRICE LIST.</h2></div><button className="button button-dark" onClick={book}>Book now <ArrowUpRight size={15}/></button></div>
          <div className="walk-calculators">{priceSets.map((set, i) => <article className="walk-calc-wrap" key={set.title} ref={el => priceRefs.current[i] = el}>
            <div className="walk-receipt" style={{ '--print': prints[i] || 0 }}><div className="receipt-brand">SALON GENTLEMEN<small>{set.title}</small></div><div className="receipt-rule"/>{set.names.map((name, n) => <div className="receipt-row" key={name}><span>{name}</span><b>${set.prices[n]}</b></div>)}<div className="receipt-rule"/><div className="receipt-row receipt-total"><span>TOTAL</span><b>${set.total}</b></div><small className="receipt-thanks">THANK YOU · SEE YOU SOON</small></div>
            <div className="walk-calculator"><div className="calc-screen"><small>AMOUNT DUE</small><b>${Math.round(set.total * (prints[i] || 0))}.00</b></div><div className="calc-keys">{['7','8','9','C','4','5','6','+','1','2','3','='].map(k => <span key={k}>{k}</span>)}<b>TOTAL</b></div><div className="calc-slot"/></div>
          </article>)}</div>
          <p className="price-footnote">All prices in USD · A little more time, always well spent.</p>
        </section>
        <section className="walk-final"><span className="serif-kicker">Your time, well spent.</span><h2>YOUR CHAIR<br/>IS WAITING.</h2><button className="button button-gold" onClick={book}>Find your appointment <ArrowUpRight size={15}/></button></section>
      </div>
    </main>
    <footer className="walk-footer"><span>SALON GENTLEMEN</span><span>CRAFTED WITH INTENTION · NEW YORK</span><button onClick={book}>BOOK AN APPOINTMENT <ArrowUpRight size={14}/></button></footer>
    <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)}/>
  </div>
}

export default App
