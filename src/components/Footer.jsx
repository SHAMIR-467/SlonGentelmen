import { ArrowUpRight, Instagram, Facebook } from 'lucide-react'
export default function Footer({ onBook }) {
  return <footer className="footer">
    <div className="footer-main">
      <div><a className="brand footer-brand" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SALON <small>GENTLEMEN</small></span></a><p>Good grooming is a quiet kind of confidence.</p></div>
      <div><span className="footer-label">EXPLORE</span><a href="#services">Services</a><a href="#story">Our story</a><a href="#team">Our barbers</a><a href="#gallery">Gallery</a></div>
      <div><span className="footer-label">VISIT</span><p>24 Mercer Street<br/>New York, NY 10013</p><p>Tue – Sun, 9am – 7pm</p></div>
      <div><span className="footer-label">GET IN TOUCH</span><a href="tel:+12125550148">+1 212 555 0148</a><a href="mailto:hello@atelier.example">hello@atelier.example</a><div className="socials"><a href="#instagram" aria-label="Instagram"><Instagram/></a><a href="#facebook" aria-label="Facebook"><Facebook/></a></div></div>
    </div>
    <div className="footer-bottom"><span>© 2025 Salon Gentlemen. Demo concept.</span><span>Privacy · Terms</span><button onClick={onBook}>Book your appointment <ArrowUpRight size={14}/></button></div>
  </footer>
}
