import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './otp.css'

export default function OtpPage({ LandingBackdrop, paths }) {
  const location = useLocation()
  const navigate = useNavigate()
  const contact = location.state?.contact || '+91 98765 43210'
  const [code, setCode] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const phone = location.state?.method === 'phone' || /^(?:\+91)?\d{10}$/.test(String(contact).replace(/\s/g, ''))
  const backTo = phone ? paths.auth : paths.email
  const backState = { contact, method: phone ? 'phone' : 'email', isNew: location.state?.isNew }

  function onCode(index, value) {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...code]
    next[index] = digit
    setCode(next)
    setError('')
    if (digit && index < 5) document.getElementById(`otp-${index + 1}`)?.focus()
  }

  function verify(event) {
    event.preventDefault()
    if (code.join('').length < 6) return setError('Please enter the 6-digit code.')
    navigate(paths.profile, { state: backState })
  }

  return <main className="otp-auth-page">
    <LandingBackdrop />
    <div className="auth-scrim" />
    <section className="otp-dialog" aria-labelledby="otp-title">
      <Link className="otp-back" to={backTo} state={backState} aria-label="Go back"><ArrowLeft size={16} /></Link>
      <form onSubmit={verify}>
        <div className="otp-copy">
          <h1 id="otp-title">Enter verification code</h1>
          <p>We sent a 6-digit code to {contact}.</p>
        </div>
        <div className="otp-row">
        {code.map((digit, index) => <input
          key={index}
          id={`otp-${index}`}
          value={digit}
          maxLength={1}
          inputMode="numeric"
          aria-label={`Digit ${index + 1}`}
          onChange={event => onCode(index, event.target.value)}
          onKeyDown={event => { if (event.key === 'Backspace' && !digit && index > 0) document.getElementById(`otp-${index - 1}`)?.focus() }}
        />)}
        </div>
        {error && <p className="otp-error">{error}</p>}
        <div className="otp-resend">Didn't get a code? <button type="button" onClick={() => { setSent(true); setCode(Array(6).fill('')) }}>{sent ? 'Code sent' : 'Resend in 00:30'}</button></div>
        <button className="otp-verify" disabled={code.join('').length !== 6}>Verify</button>
      </form>
    </section>
  </main>
}
