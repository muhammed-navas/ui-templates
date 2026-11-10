import { useState } from 'react'
import { CABINS, PASSENGERS, TRIP_TYPES } from '../data.js'
import { Calendar, Check, Chevron, Landing, Plane, Search, Swap, Takeoff, Users } from './icons.jsx'

const inDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

/** Flight search card — lives inside the hero, overlapping the plane. */
export default function SearchBar() {
  const [trip, setTrip] = useState('One Way')
  const [cabin, setCabin] = useState('')
  const [from, setFrom] = useState('Zurich')
  const [to, setTo] = useState('Tokyo')
  const [depart, setDepart] = useState(inDays(14))
  const [ret, setRet] = useState(inDays(21))
  const [pax, setPax] = useState('2 Adults, 1 Child')
  const [status, setStatus] = useState('idle') // idle | loading | done
  const [spin, setSpin] = useState(false)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setSpin((s) => !s)
  }

  const submit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('done'), 900)
  }

  const twoDates = trip !== 'One Way'

  return (
    <form className="sbar" id="search" onSubmit={submit} aria-label="Search flights">
      <div className="sbar__head">
        <div className="sbar__trips" role="radiogroup" aria-label="Trip type">
          {TRIP_TYPES.map((t) => (
            <label key={t} className={`check ${trip === t ? 'is-on' : ''}`}>
              <input type="radio" name="trip" value={t} checked={trip === t} onChange={() => setTrip(t)} />
              <span className="check__box">
                <Check size={11} w={2.4} />
              </span>
              {t}
            </label>
          ))}
        </div>
        <label className="sbar__class">
          <span className="sr-only">Cabin class</span>
          <select value={cabin} onChange={(e) => setCabin(e.target.value)}>
            <option value="">Select Class</option>
            {CABINS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <Chevron size={14} />
        </label>
      </div>

      <div className="sbar__fields">
        <div className="field field--route">
          <label className="field__part">
            <span className="field__icon">
              <Takeoff size={16} />
            </span>
            <span className="field__text">
              <small>Departure City</small>
              <input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="City or airport" />
            </span>
          </label>
          <button type="button" className={`sbar__swap ${spin ? 'is-spun' : ''}`} onClick={swap} aria-label="Swap departure and arrival">
            <Swap size={13} />
          </button>
          <label className="field__part">
            <span className="field__icon">
              <Landing size={16} />
            </span>
            <span className="field__text">
              <small>Arrival City</small>
              <input value={to} onChange={(e) => setTo(e.target.value)} placeholder="City or airport" />
            </span>
          </label>
        </div>

        <label className="field">
          <span className="field__icon">
            <Calendar size={16} />
          </span>
          <span className="field__text">
            <small>{twoDates ? 'Departure - Return' : 'Departure'}</small>
            <span className="field__dates">
              <input type="date" value={depart} min={inDays(0)} onChange={(e) => setDepart(e.target.value)} />
              {twoDates && (
                <>
                  <i>–</i>
                  <input type="date" value={ret} min={depart} onChange={(e) => setRet(e.target.value)} />
                </>
              )}
            </span>
          </span>
        </label>

        <label className="field">
          <span className="field__icon">
            <Users size={16} />
          </span>
          <span className="field__text">
            <small>Traveler</small>
            <select value={pax} onChange={(e) => setPax(e.target.value)}>
              {PASSENGERS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </span>
        </label>

        <button type="submit" className="sbar__go" disabled={status === 'loading'}>
          {status === 'loading' ? <span className="spinner" aria-hidden="true" /> : <Search size={16} w={1.8} />}
          {status === 'loading' ? 'Searching…' : 'Search'}
        </button>
      </div>

      <p className={`sbar__result ${status === 'done' ? 'is-on' : ''}`} aria-live="polite">
        {status === 'done' && (
          <>
            <Plane size={13} /> 128 {cabin ? cabin.toLowerCase() : ''} flights found from <strong>{from || 'anywhere'}</strong> to{' '}
            <strong>{to || 'anywhere'}</strong>, starting at $249
          </>
        )}
      </p>
    </form>
  )
}
