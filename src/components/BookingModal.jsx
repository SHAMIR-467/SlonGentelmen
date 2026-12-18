import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowLeft, ArrowRight, Check, MapPin, Home, Scissors } from 'lucide-react'
import { services, barbers } from '../data/siteData'

const times = ['09:00', '09:45', '10:30', '11:15', '12:00', '13:30', '14:15', '15:00', '16:00', '17:00']
const today = new Date()
const dateValue = (offset) => {
  const d = new Date(today)
  d.setDate(today.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

export default function BookingModal({ open, onClose }) {
  const [step, setStep] = useState(0)
  const [booking, setBooking] = useState({ type: 'studio', service: '', barber: 'Any available barber', date: dateValue(1), time: '', name: '', email: '', phone: '', address: '' })
  const [confirmed, setConfirmed] = useState(false)
  const update = (key, value) => setBooking(prev => ({ ...prev, [key]: value }))
  const selectedService = useMemo(() => services.find(s => s.id === booking.service), [booking.service])
  const canContinue = [
    Boolean(booking.type),
    Boolean(booking.service),
    Boolean(booking.barber),
    Boolean(booking.date && booking.time),
    Boolean(booking.name.trim() && booking.email.includes('@') && booking.phone.trim() && (booking.type === 'studio' || booking.address.trim()))
  ][step]
  const next = () => { if (canContinue) setStep(s => Math.min(4, s + 1)) }
  const reset = () => { setStep(0); setConfirmed(false); setBooking({ type: 'studio', service: '', barber: 'Any available barber', date: dateValue(1), time: '', name: '', email: '', phone: '', address: '' }) }
  const submit = (e) => { e.preventDefault(); if (canContinue) setConfirmed(true) }

  return (
    <AnimatePresence>
      {open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && onClose()}>
        <motion.div className="booking-modal" initial={{ opacity: 0, y: 28, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }} transition={{ duration: .3 }}>
          <div className="modal-top">
            <div><span className="eyebrow">ATELIER APPOINTMENTS</span><h3>{confirmed ? 'You’re on the list.' : 'Reserve your time.'}</h3></div>
            <button className="icon-button" aria-label="Close booking" onClick={onClose}><X/></button>
          </div>
          {confirmed ? (
            <div className="confirmation">
              <div className="success-icon"><Check size={27}/></div>
              <h4>Request received, {booking.name.split(' ')[0]}.</h4>
              <p>This is a front-end demo confirmation. No real appointment has been created yet.</p>
              <div className="confirmation-card">
                <div><span>Service</span><strong>{selectedService?.name}</strong></div>
                <div><span>Visit type</span><strong>{booking.type === 'studio' ? 'In-studio' : 'At-home'}</strong></div>
                <div><span>Date & time</span><strong>{booking.date} · {booking.time}</strong></div>
                <div><span>Barber</span><strong>{booking.barber}</strong></div>
                <div><span>Estimated total</span><strong>${selectedService?.price}{booking.type === 'home' ? ' + travel' : ''}</strong></div>
              </div>
              <button className="button button-gold button-full" onClick={() => { reset(); onClose() }}>Done</button>
            </div>
          ) : (
            <>
              <div className="step-track"><div style={{ width: `${(step + 1) * 20}%` }}/></div>
              <div className="step-label"><span>STEP 0{step + 1} / 05</span><span>{['Visit type', 'Choose service', 'Choose barber', 'Date & time', 'Your details'][step]}</span></div>
              <form onSubmit={submit}>
                <div className="booking-content">
                  {step === 0 && <div className="choice-grid">
                    <button type="button" className={`visit-choice ${booking.type === 'studio' ? 'selected' : ''}`} onClick={() => update('type', 'studio')}><MapPin/><strong>Visit our studio</strong><span>Settle into the Atelier experience.</span></button>
                    <button type="button" className={`visit-choice ${booking.type === 'home' ? 'selected' : ''}`} onClick={() => update('type', 'home')}><Home/><strong>At-home service</strong><span>Professional grooming, at your address.</span></button>
                  </div>}
                  {step === 1 && <div className="booking-service-list">{services.map(s => <button type="button" key={s.id} className={`booking-service ${booking.service === s.id ? 'selected' : ''}`} onClick={() => update('service', s.id)}><img src={s.image} alt=""/><span><strong>{s.name}</strong><small>{s.duration} · {s.category}</small></span><b>${s.price}</b></button>)}</div>}
                  {step === 2 && <div className="barber-options"><button type="button" className={`barber-option ${booking.barber === 'Any available barber' ? 'selected' : ''}`} onClick={() => update('barber', 'Any available barber')}><span className="avatar-any">A</span><span><strong>Any available barber</strong><small>First available specialist</small></span></button>{barbers.map(b => <button type="button" key={b.name} className={`barber-option ${booking.barber === b.name ? 'selected' : ''}`} onClick={() => update('barber', b.name)}><img src={b.image} alt=""/><span><strong>{b.name}</strong><small>{b.role}</small></span></button>)}</div>}
                  {step === 3 && <div className="date-time-wrap"><label className="field-label">Choose a date<input type="date" min={dateValue(0)} value={booking.date} onChange={e => update('date', e.target.value)}/></label><span className="field-label">Available times</span><div className="time-grid">{times.map((t, i) => <button type="button" key={t} disabled={i === 4} className={booking.time === t ? 'selected' : ''} onClick={() => update('time', t)}>{t}</button>)}</div><p className="field-note">Times shown are sample availability for this demo.</p></div>}
                  {step === 4 && <div className="details-grid"><label className="field-label">Full name<input required value={booking.name} onChange={e => update('name', e.target.value)} placeholder="Your name"/></label><label className="field-label">Email address<input required type="email" value={booking.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com"/></label><label className="field-label">Phone number<input required value={booking.phone} onChange={e => update('phone', e.target.value)} placeholder="+1 555 000 0000"/></label>{booking.type === 'home' && <label className="field-label full-field">Home address<input required value={booking.address} onChange={e => update('address', e.target.value)} placeholder="Street, area, city"/></label>}<div className="booking-summary full-field"><span>{selectedService?.name || 'Selected service'} · {booking.type === 'home' ? 'At-home' : 'In-studio'}</span><strong>${selectedService?.price || 0}{booking.type === 'home' ? ' + travel' : ''}</strong></div></div>}
                </div>
                <div className="modal-footer">
                  <button type="button" className="button button-quiet" onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}>{step > 0 && <ArrowLeft size={15}/>} {step === 0 ? 'Cancel' : 'Back'}</button>
                  {step < 4 ? <button type="button" className="button button-gold" disabled={!canContinue} onClick={next}>Continue <ArrowRight size={15}/></button> : <button type="submit" className="button button-gold" disabled={!canContinue}>Confirm demo <Check size={15}/></button>}
                </div>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  )
}
