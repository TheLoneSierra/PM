import { useMemo, useRef, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import OtpPage from './components/auth/OtpPage'
import CreatorPreview from './components/creator/CreatorPreview'
import {
  AlertTriangle, ArrowLeft, ArrowRight, Bell, CalendarDays, Check, CheckCircle2, ChevronDown,
  ChevronLeft, ChevronRight, Clock3, CreditCard, ExternalLink, Globe2, LayoutDashboard,
  Eye, LockKeyhole, Mail, Menu, MoreHorizontal, Phone, Plus, Search, ShieldCheck,
  UserRound, Users, Video, X,
} from 'lucide-react'

const paths = {
  landing: '/', auth: '/auth', email: '/auth/email', otp: '/auth/otp',
  profile: '/auth/profile', recovery: '/auth/recovery', inbox: '/auth/inbox',
  preview: '/creator/preview', bookings: '/bookings', bookingSetup: '/bookings/availability', bookingDashboard: '/bookings/dashboard', book: '/book',
  confirmation: '/book/confirmation',
}

function Brand({ dark = false }) {
  return <Link className={`brand ${dark ? 'brand-dark' : ''}`} to="/" aria-label="PurpleMerit home"><span className="brand-mark">p</span><span>purplemerit</span></Link>
}

function PublicHeader() {
  return <header className="site-header">
    <Brand />
    <nav className="public-nav" aria-label="Main navigation">
      <a href="#how-it-works">Nav 1</a><a href="#features">Nav 2</a><a href="#about">Nav 3</a><a href="#footer">Nav 4</a>
    </nav>
    <Link className="button button-dark header-cta" to={paths.auth}>Join as a Creator</Link>
    <button className="mobile-menu" aria-label="Open menu"><Menu size={20} /></button>
  </header>
}

function LandingHeader() {
  return <header className="site-header landing-header">
    <div className="landing-logo-placeholder" aria-label="Logo" />
    <nav className="public-nav" aria-label="Main navigation">
      <a href="#nav-1">Nav 1</a><a href="#nav-2">Nav 2</a><a href="#nav-3">Nav 3</a><a href="#nav-4">Nav 4</a>
    </nav>
    <div className="landing-header-actions"><Link to={paths.auth}>Sign In</Link><Link className="button button-dark header-cta" to={paths.auth}>Join as a Creator</Link></div>
  </header>
}

function Landing() {
  return <div className="landing-page">
    <LandingHeader />
    <main className="landing-main">
      <section className="hero-section">
        <p className="eyebrow">PLACEHOLDER EYEBROW TEXT</p>
        <h1>Lo-Fi Dummy Headline Goes<br className="desktop-break" /> Here</h1>
        <p className="hero-copy">Placeholder supporting copy for the dummy landing page. This<br className="desktop-break" /> text stands in for real messaging until content is finalized.</p>
        <div className="hero-actions"><Link className="button button-primary" to={paths.book}>Get Started</Link><a className="button button-outline" href="#image-placeholder">Learn More</a></div>
        <div className="hero-placeholder" id="image-placeholder"><span>IMAGE PLACEHOLDER</span></div>
      </section>
    </main>
  </div>
}

function LandingBackdrop() {
  return <div className="auth-backdrop" aria-hidden="true">
    <PublicHeader />
    <section className="hero-section">
      <p className="eyebrow">PLACEHOLDER EYEBROW TEXT</p>
      <h1>Lo-Fi Dummy Headline Goes<br className="desktop-break" /> Here</h1>
      <p className="hero-copy">Placeholder supporting copy for the dummy landing page. This<br className="desktop-break" /> text stands in for real messaging until content is finalized.</p>
      <div className="hero-actions"><span className="button button-primary">Get Started</span><span className="button button-outline">Learn More</span></div>
      <div className="hero-placeholder"><span>IMAGE PLACEHOLDER</span></div>
    </section>
  </div>
}

function AuthShell({ children, backTo = '/', backState, onBack, start = false, compact = false }) {
  return <main className={`auth-page ${compact ? 'auth-compact-page' : ''} ${compact === 'recovery' ? 'auth-recovery-page' : ''}`}><LandingBackdrop /><div className="auth-scrim" />
    <section className={`auth-card ${start ? 'auth-start-card' : compact === 'recovery' ? 'auth-recovery-card' : compact === 'existing' ? 'auth-existing-card' : compact ? 'auth-new-card' : 'auth-flow-card'}`}>
      {onBack ? <button className="back-link" type="button" onClick={onBack} aria-label="Go back"><ArrowLeft size={17} /></button> : <Link className="back-link" to={backTo} state={backState} aria-label="Go back"><ArrowLeft size={17} /></Link>}
      {!compact && <><div className="auth-avatar" aria-hidden="true" />
      <div className="auth-start-heading"><h1>Welcome to Creators.app</h1><p>Please sign in or sign up below.</p></div></>}{children}
    </section>
  </main>
}

function AuthStart() {
  const location = useLocation()
  const [method, setMethod] = useState(location.state?.method === 'phone' ? 'phone' : 'email')
  const [value, setValue] = useState(location.state?.contact || '')
  const [error, setError] = useState('')
  const [isNew, setIsNew] = useState(Boolean(location.state?.isNew))
  const navigate = useNavigate()
  function continueAuth(e) {
    e.preventDefault()
    if (method === 'email' && !/^\S+@\S+\.\S+$/.test(value)) return setError('Please enter a valid email address.')
    if (method === 'phone' && value.replace(/\D/g, '').length < 10) return setError('Please enter a valid phone number.')
    setError('')
    navigate(method === 'email' ? paths.email : paths.otp, { state: { contact: value, method, isNew: method === 'email' && isNew } })
  }
  return <AuthShell start><div className="auth-method-row"><strong>{method === 'email' ? 'Email' : 'Mobile number'}</strong><button type="button" onClick={() => { setMethod(method === 'email' ? 'phone' : 'email'); setError(''); setIsNew(false) }}>{method === 'email' ? <><span>▯</span> Use Mobile Number</> : <><Mail size={12} /> Use Email</>}</button></div>
    <form onSubmit={continueAuth} className="figma-auth-form">
      <input id="auth-contact" aria-label={method === 'email' ? 'Email' : 'Mobile number'} value={value} onChange={e => setValue(e.target.value)} placeholder={method === 'email' ? 'you@email.com' : '+91 00000 00000'} type={method === 'email' ? 'email' : 'tel'} />
      {error && <p className="inline-error">{error}</p>}
      <button className="figma-auth-submit" type="submit" disabled={!value.trim()}>{method === 'email' ? isNew ? 'Create Account with Email' : 'Continue with Email' : 'Send Code'}</button>
    </form>
    {method === 'email' && <p className="auth-account-switch">{isNew ? 'Already have an account?' : 'New to Creators.app?'} <button type="button" onClick={() => { setIsNew(value => !value); setError('') }}>{isNew ? 'Sign in' : 'Create an account'}</button></p>}
    {method === 'email' && <div className="auth-social"><button onClick={() => navigate(paths.profile)}><svg className="social-google-icon" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.57-.05-1.12-.15-1.65H9v3.12h4.84a4.14 4.14 0 0 1-1.8 2.72v2.02h2.91c1.7-1.56 2.69-3.86 2.69-6.21Z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.26c-.8.54-1.82.86-3.05.86-2.34 0-4.33-1.58-5.04-3.7H.96v2.33A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.96 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3-2.33Z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.43 1.35l2.57-2.57A8.6 8.6 0 0 0 9 0a9 9 0 0 0-8.04 4.95l3 2.33c.71-2.12 2.7-3.7 5.04-3.7Z"/></svg>Sign in with Google</button><button onClick={() => navigate(paths.profile)}><svg className="social-apple-icon" viewBox="0 0 18 20" aria-hidden="true"><path d="M14.9 10.7c0-2.4 2-3.6 2.1-3.7a4.5 4.5 0 0 0-3.5-1.9c-1.5-.2-2.9.9-3.7.9s-2-.9-3.3-.9A4.8 4.8 0 0 0 2.6 7.5c-1.8 3.1-.5 7.8 1.3 10.3.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8 2.3-1.2 3.1-2.5a11 11 0 0 0 1.4-2.9 4.2 4.2 0 0 1-2.5-4.2ZM12.5 3.5A4.4 4.4 0 0 0 13.5.2a4.5 4.5 0 0 0-3 1.6 4.2 4.2 0 0 0-1 3.2 3.8 3.8 0 0 0 3-1.5Z" transform="scale(.86) translate(1 1)"/></svg>Sign in with Apple</button></div>}
  </AuthShell>
}

function EmailAccess() {
  const location = useLocation(); const navigate = useNavigate()
  const contact = location.state?.contact || 'aanya@example.com'
  const [password, setPassword] = useState(''); const [showPassword, setShowPassword] = useState(false); const [error, setError] = useState('')
  const [isNew, setIsNew] = useState(Boolean(location.state?.isNew))
  const validNewPassword = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password)
  function submit(e) { e.preventDefault(); if (isNew) { if (!validNewPassword) return; navigate(paths.profile, { state: { contact, method: 'email', isNew: true } }); return } if (!password) return setError('Please enter your password.'); setError(''); navigate(paths.bookings, { state: { contact, method: 'email' } }) }
  if (isNew) return <AuthShell compact backTo={paths.auth} backState={{ contact, method: 'email', isNew: true }}>
    <div className="new-account-email"><span>{contact}</span><button type="button" onClick={() => navigate(paths.auth, { state: { contact, method: 'email', isNew: true } })}>Edit</button></div>
    <div className="new-account-heading"><h1>Create a password</h1><p>You're creating a new Creators.app account.</p></div>
    <form className="new-account-form" onSubmit={submit}>
      <div className={`new-password-wrap ${password && !validNewPassword ? 'invalid' : ''}`}><input aria-label="Create a password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError('') }} placeholder="Create a password" /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)}><Eye size={14} /></button></div>
      {password && !validNewPassword ? <p className="password-hint password-error"><AlertTriangle size={10} />Password must be 8+ characters and include a letter, a number, and a symbol.</p> : !password && <p className="password-hint">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>}
      {error && <p className="inline-error">{error}</p>}
      <button className="new-account-submit" disabled={!validNewPassword}>Create Account</button>
    </form>
  </AuthShell>
  return <AuthShell compact="existing" backTo={paths.auth} backState={{ contact, method: 'email' }}>
    <div className="new-account-email"><span>{contact}</span><button type="button" onClick={() => navigate(paths.auth, { state: { contact, method: 'email' } })}>Edit</button></div>
    <div className="existing-password-heading"><h1>Enter your password</h1><p>Welcome back! Enter your password to continue.</p></div>
    <form className="existing-password-form" onSubmit={submit}>
      <div className="new-password-wrap"><input aria-label="Enter your password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError('') }} placeholder="Enter your password" /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)}><Eye size={14} /></button></div>
      <Link className="existing-forgot" to={paths.recovery} state={{ contact }}>Forgot password?</Link>
      {error && <p className="inline-error">{error}</p>}
      <button className="new-account-submit" disabled={!password.trim()}>Log In</button>
    </form>
    <button className="existing-create-link" type="button" onClick={() => { setIsNew(true); setError('') }}>Create an account</button>
  </AuthShell>
}

function ProfileCompletion() {
  const location = useLocation(); const navigate = useNavigate(); const [firstName, setFirstName] = useState(''); const [lastName, setLastName] = useState(''); const [username, setUsername] = useState(''); const [photo, setPhoto] = useState('')
  const [cropSource, setCropSource] = useState(''); const [zoom, setZoom] = useState(1); const [offset, setOffset] = useState({ x: 0, y: 0 }); const [imageSize, setImageSize] = useState(null); const [frameSize, setFrameSize] = useState(388); const [photoError, setPhotoError] = useState('required'); const [uploadFailed, setUploadFailed] = useState(false)
  const imageRef = useRef(null); const frameRef = useRef(null); const dragRef = useRef(null)
  const canContinue = photo && firstName.trim() && lastName.trim() && username.trim()
  const handlePhotoSelect = e => {
    const input = e.currentTarget
    const file = e.target.files?.[0]
    if (!file) return
    input.value = ''
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size >= 5 * 1024 * 1024) {
      setPhotoError('invalid')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setUploadFailed(true)
        return
      }
      setCropSource(reader.result); setZoom(1); setOffset({ x: 0, y: 0 }); setImageSize(null)
    }
    reader.onerror = () => { setCropSource(''); setUploadFailed(true) }
    reader.readAsDataURL(file)
  }
  const savePhoto = () => {
    const image = imageRef.current; const canvas = document.createElement('canvas'); const frame = frameRef.current
    if (!image || !frame || !imageSize) { setCropSource(''); setUploadFailed(true); return }
    const displaySize = frame.clientWidth; const scale = Math.max(displaySize / imageSize.width, displaySize / imageSize.height) * zoom
    const left = (displaySize - imageSize.width * scale) / 2 + offset.x; const top = (displaySize - imageSize.height * scale) / 2 + offset.y
    const centerX = (displaySize / 2 - left) / scale; const centerY = (displaySize / 2 - top) / scale; const cropDiameter = displaySize * .74; const sourceDiameter = cropDiameter / scale
    canvas.width = 512; canvas.height = 512
    const ctx = canvas.getContext('2d')
    if (!ctx) { setCropSource(''); setUploadFailed(true); return }
    ctx.beginPath(); ctx.arc(256, 256, 256, 0, Math.PI * 2); ctx.clip()
    ctx.drawImage(image, centerX - sourceDiameter / 2, centerY - sourceDiameter / 2, sourceDiameter, sourceDiameter, 0, 0, 512, 512)
    let result
    try { result = canvas.toDataURL('image/png') } catch { setCropSource(''); setUploadFailed(true); return }
    setPhoto(result); setPhotoError(''); setCropSource('')
  }
  const beginDrag = e => { e.currentTarget.setPointerCapture(e.pointerId); dragRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y } }
  const moveDrag = e => { if (!dragRef.current) return; setOffset({ x: e.clientX - dragRef.current.x, y: e.clientY - dragRef.current.y }) }
  const endDrag = () => { dragRef.current = null }
  return <main className="auth-page auth-compact-page"><LandingBackdrop /><div className="auth-scrim" /><section className="profile-complete-card">
    <h1>Complete your profile</h1><p className="profile-intro">This is how fans will see you.</p>
    <label className={`profile-photo ${photo ? 'has-photo' : ''} ${photoError ? 'has-error' : ''}`} htmlFor="profile-photo-upload" aria-label={photo ? 'Replace profile photo' : 'Add a profile photo'}>{photo ? <img src={photo} alt="Profile preview" /> : <><UserRound size={30} /><span><Plus size={13} /></span></>}</label><input id="profile-photo-upload" className="visually-hidden" type="file" accept="image/png,image/jpeg" onChange={handlePhotoSelect} />
    {photoError && <p className="profile-photo-error" role="alert"><AlertTriangle size={11} />{photoError === 'required' ? 'A profile photo is required' : 'This file is too large. Please use a PNG or JPG under 5MB.'}</p>}
    {photo && <button className="replace-photo" type="button" onClick={() => document.getElementById('profile-photo-upload')?.click()}>Replace Photo</button>}
    <div className="profile-name-row"><label>First Name<input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" /></label><label>Last Name<input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" /></label></div>
    <label className="profile-username">Username<input value={username} onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, ''))} placeholder="Choose a username" /></label>
    <p className="profile-url">creators.app/{username || 'username'}</p>
    <button className="profile-continue" disabled={!canContinue} onClick={() => navigate(paths.preview, { state: { ...location.state, firstName, lastName, username, photo } })}>Continue</button>
  </section>{cropSource && <div className="crop-overlay" role="dialog" aria-modal="true" aria-labelledby="crop-title"><section className="crop-modal">
    <h2 id="crop-title">Crop your photo</h2><p className="crop-subtitle">For best results, use a PNG or JPG image at least 300 × 300px.</p>
    <div className="crop-frame" ref={frameRef} onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
      <img ref={imageRef} src={cropSource} alt="Photo to crop" onLoad={e => { const w = e.currentTarget.naturalWidth; const h = e.currentTarget.naturalHeight; const s = frameRef.current?.clientWidth || 388; setImageSize({ width: w, height: h }); setFrameSize(s) }} style={imageSize ? { width: imageSize.width * Math.max(frameSize / imageSize.width, frameSize / imageSize.height) * zoom, height: imageSize.height * Math.max(frameSize / imageSize.width, frameSize / imageSize.height) * zoom, transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))` } : {}} />
      <div className="crop-dim" /><div className="crop-circle" />
    </div>
    <div className="crop-zoom"><span aria-hidden="true">▧</span><input aria-label="Zoom photo" type="range" min="1" max="2.5" step="0.01" value={zoom} onChange={e => setZoom(Number(e.target.value))} /><span aria-hidden="true">▧</span></div>
    <div className="crop-actions"><button className="crop-cancel" type="button" onClick={() => { setCropSource(''); setPhotoError(photo ? '' : 'required') }}>Cancel</button><button className="crop-save" type="button" onClick={savePhoto}>Save Photo</button></div>
  </section></div>}{uploadFailed && <div className="upload-failure-overlay" role="dialog" aria-modal="true" aria-labelledby="upload-failure-title"><section className="upload-failure-card">
    <h2 id="upload-failure-title">Upload failed</h2><p>Check your connection and try again.</p>
    <div className="upload-failure-preview"><span><AlertTriangle size={17} /></span><small>Upload failed</small></div>
    <div className="upload-failure-actions"><button type="button" onClick={() => setUploadFailed(false)}>Cancel</button><button type="button" onClick={() => { setUploadFailed(false); document.getElementById('profile-photo-upload')?.click() }}>Try Again</button></div>
  </section></div>}</main>
}

function Recovery() {
  const location = useLocation()
  const navigate = useNavigate()
  const [email] = useState(location.state?.contact || 'aanya@example.com')
  const [showResendModal, setShowResendModal] = useState(false)
  const goBack = () => {
    if (showResendModal) {
      setShowResendModal(false)
      return
    }
    navigate(paths.email, { state: { contact: email } })
  }
  const editEmail = () => navigate(paths.auth, { state: { contact: email, method: 'email' } })

  return <AuthShell compact="recovery" onBack={goBack}>
    <div className="new-account-email"><span>{email}</span><button type="button" onClick={editEmail}>Edit</button></div>
    {showResendModal ? <>
      <div className="recovery-heading"><h1>Reset your password</h1><p>We'll send a reset link to the email above.</p></div>
      <button className="recovery-submit" type="button" onClick={() => setShowResendModal(false)}>Send Reset Link</button>
    </> : <>
      <div className="recovery-heading"><h1>Check your inbox</h1><p>We've sent a password reset link to {email}.</p></div>
      <Link className="recovery-submit" to={paths.email} state={{ contact: email }}>Back to Log In</Link>
      <p className="resend-line recovery-resend">Didn't get it? <button type="button" onClick={() => setShowResendModal(true)}>Resend link</button></p>
    </>}
  </AuthShell>
}

function Inbox() {
  const location = useLocation()
  return <AuthShell backTo={paths.recovery} backState={{ contact: location.state?.contact }}><div className="success-state"><div className="success-icon"><CheckCircle2 size={25} /></div><span className="step-label">PASSWORD RESET</span><h1>Check your inbox</h1><p>If an account exists for that email, you'll receive a reset link shortly. It may take a minute to arrive.</p><Link className="button button-dark button-full" to={paths.email} state={{ contact: location.state?.contact }}>Back to sign in</Link><p className="resend-line inbox-resend">Didn't receive it? <button onClick={() => window.location.reload()}>Resend link</button></p></div></AuthShell>
}

const sampleBookings = [
  { name: 'Ananya Mehta', service: 'Brand Strategy Session', date: 'Today, 10:30 AM', length: '60 min', status: 'Confirmed', initials: 'AM', color: 'coral' },
  { name: 'Rohan Kapoor', service: 'Portfolio Review', date: 'Today, 1:00 PM', length: '45 min', status: 'Pending', initials: 'RK', color: 'lavender' },
  { name: 'Priya Sharma', service: 'Creative Consultation', date: 'Tomorrow, 11:00 AM', length: '30 min', status: 'Confirmed', initials: 'PS', color: 'mint' },
  { name: 'Karan Malhotra', service: 'Brand Strategy Session', date: 'Dec 22, 3:30 PM', length: '60 min', status: 'Cancelled', initials: 'KM', color: 'sand' },
]

function CreatorNav({ active = 'Bookings', onNavigate }) {
  const navLink = (label, icon, to = paths.bookings, badge = '') => <Link key={label} to={to} onClick={onNavigate} className={`creator-nav-link ${active === label ? 'active' : ''}`}>{icon}<span>{label}</span>{badge && <b>{badge}</b>}</Link>
  return <aside className="creator-sidenav">
    <Link className="creators-brand" to={paths.bookings} onClick={onNavigate}><span className="creators-logo">▪</span>Creators.app</Link>
    <span className="sidenav-label">YOUR WEBSITE</span><Link className="site-address" to={paths.preview} onClick={onNavigate}><span className="site-avatar">AK</span><span>creators.app/aanya</span><ChevronRight size={14} /></Link>
    <span className="sidenav-label">OVERVIEW</span><nav className="creator-nav-list">{navLink('Home', <LayoutDashboard size={15} />, paths.bookings)}{navLink('Bookings', <CalendarDays size={15} />, paths.bookings)}{navLink('Messages', <Mail size={15} />)}{navLink('Analytics', <Video size={15} />)}</nav>
    <span className="sidenav-label with-rule">MAIN</span><nav className="creator-nav-list">{navLink('Brands & Work', <Users size={15} />, paths.bookingDashboard, '3')}{navLink('DM Automation', <MessageIcon />)}{navLink('Scheduling Posts', <CalendarDays size={15} />)}</nav>
    <span className="sidenav-label with-rule">MORE</span><nav className="creator-nav-list">{navLink('Wallet & Earnings', <CreditCard size={15} />)}</nav>
    <div className="creator-profile-bottom"><span className="profile-initials">KD</span><span><strong>Karina Dang</strong><small>karina.dang@gmail.com</small></span><ChevronDown size={13} /></div>
  </aside>
}

function MessageIcon() { return <Mail size={15} /> }

function CreatorFrame({ active = 'Bookings', onNavigate, children }) {
  return <div className="creators-app"><CreatorNav active={active} onNavigate={onNavigate} /><main className="creator-app-main">{children}</main></div>
}

function BookingsIntro() {
  const navigate = useNavigate()
  return <CreatorFrame><div className="creator-page-wrap"><div className="creator-page-title"><h1>Bookings</h1><p>Get booked for 1:1 calls by fans and brands.</p></div>
    <section className="booking-intro-hero"><div className="hero-rings" /><div className="intro-copy"><span>BOOKINGS · 1:1 CALLS</span><h2>Get paid for your time,<br />and let brands come to you</h2><p>Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p><button className="intro-cta" onClick={() => navigate(paths.bookingSetup)}>Set up bookings <ArrowRight size={15} /></button><small>Takes about 3 minutes. Nothing goes live until you share your link.</small></div><div className="intro-request-card"><div className="request-mini-person"><span className="mini-avatar">P</span><strong>Priya Sharma</strong><b>₹1,500</b></div><small>Video · 30 min · Thu, 4:00 PM</small><div className="intro-request-actions"><button onClick={() => navigate(paths.bookingDashboard)}>Decline</button><button onClick={() => navigate(paths.bookingDashboard)}>Accept</button></div><div className="brand-call-toast"><span>⌘</span> Nia wants a collab call</div></div></section>
    <section className="setup-steps-card"><header><span>GET STARTED · 2 STEPS + 2 OPTIONAL</span><b><i /> <i /> 0 of 2 done</b></header><div className="setup-step-grid"><article><span className="number-badge">1</span><h3>Set your hours &amp; prices</h3><p>Pick when people can book you and what each call costs — all on one page.</p><button onClick={() => navigate(paths.bookingSetup)}>Set hours &amp; prices <ArrowRight size={13} /></button></article><article><span className="number-badge">2</span><h3>Let AI take brand calls <em>Optional</em></h3><p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p><button onClick={() => navigate(paths.bookingDashboard)}>Set up AI agent <ArrowRight size={13} /></button></article></div></section>
  </div></CreatorFrame>
}

const weeklyHoursSeed = [
  { day: 'Monday', on: true, ranges: ['10:00 AM – 1:00 PM', '3:00 – 6:00 PM'] },
  { day: 'Tuesday', on: true, ranges: ['10:00 AM – 1:00 PM', '2:00 – 6:00 PM'] },
  { day: 'Wednesday', on: true, ranges: ['10:00 AM – 6:00 PM'] },
  { day: 'Thursday', on: true, ranges: ['11:00 AM – 1:00 PM', '2:00 – 6:00 PM'] },
  { day: 'Friday', on: true, ranges: ['10:00 AM – 4:00 PM'] },
  { day: 'Saturday', on: true, ranges: ['11:00 AM – 2:00 PM'] },
  { day: 'Sunday', on: false, ranges: [] },
]

function AvailabilitySettings() {
  const navigate = useNavigate()
  const [hours, setHours] = useState(weeklyHoursSeed)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [activeTab, setActiveTab] = useState('availability')
  const [unsavedAction, setUnsavedAction] = useState('')
  const [pendingPath, setPendingPath] = useState(paths.bookings)
  const [editingSlot, setEditingSlot] = useState(null)
  const [copySourceIndex, setCopySourceIndex] = useState(null)
  const [copyTargets, setCopyTargets] = useState([])
  const [modal, setModal] = useState(false)
  const [unavailable, setUnavailable] = useState([{ label: 'OCT', range: '15–18', title: 'Travelling', detail: 'Unavailable all day' }])
  const [calendarMonth, setCalendarMonth] = useState(new Date(2026, 9, 1))
  const [selectedRange, setSelectedRange] = useState({ start: 20, end: 22 })
  const [choosingEnd, setChoosingEnd] = useState(false)
  const [note, setNote] = useState('Goa shoot')
  const [toast, setToast] = useState('')
  const [bookingLinkCopied, setBookingLinkCopied] = useState(false)

  function markDirty() {
    setDirty(true)
    setSaved(false)
  }
  function updateHours(index, updater) {
    setHours(current => current.map((row, i) => i === index ? updater(row) : row))
    markDirty()
  }
  function isSameHours(first, second) {
    return first.on === second.on && first.ranges.length === second.ranges.length && first.ranges.every((range, i) => range === second.ranges[i])
  }
  function openCopyPopover(index) {
    const source = hours[index]
    const weekdayTargets = hours
      .map((row, i) => ({ row, i }))
      .filter(({ row, i }) => i !== index && i < 5 && row.on && !isSameHours(source, row))
      .map(({ i }) => i)
    const weekendTargets = hours
      .map((row, i) => ({ row, i }))
      .filter(({ row, i }) => i !== index && i >= 5 && row.on && !isSameHours(source, row))
      .map(({ i }) => i)
    setCopySourceIndex(index)
    setCopyTargets(weekdayTargets.length ? weekdayTargets : weekendTargets.slice(0, 1))
  }
  function applyCopyHours() {
    if (copySourceIndex === null || !copyTargets.length) return
    const source = hours[copySourceIndex]
    setHours(current => current.map((row, i) => copyTargets.includes(i) && !isSameHours(source, row)
      ? { ...row, on: source.on, ranges: [...source.ranges] }
      : row))
    markDirty()
    setCopySourceIndex(null)
    setCopyTargets([])
    setToast(`Copied ${source.day}'s hours`)
    setTimeout(() => setToast(''), 1800)
  }
  function openSlotEditor(dayIndex, rangeIndex) {
    const range = hours[dayIndex].ranges[rangeIndex]
    const endTime = range.split(' – ').pop()
    setEditingSlot({ dayIndex, rangeIndex, selectedTime: endTime })
  }
  function timeInMinutes(value, fallbackPeriod) {
    const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i)
    if (!match) return 0
    let hour = Number(match[1]) % 12
    const period = (match[3] || fallbackPeriod || 'AM').toUpperCase()
    if (period === 'PM') hour += 12
    return hour * 60 + Number(match[2])
  }
  function endTimeOptions(slot) {
    const range = hours[slot.dayIndex].ranges[slot.rangeIndex]
    const [start, end] = range.split(' – ')
    const period = end.match(/AM|PM/i)?.[0]
    const startMinutes = timeInMinutes(start, period)
    return [...new Set([slot.selectedTime, '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'])]
      .filter(time => timeInMinutes(time) > startMinutes)
  }
  function addSlot(dayIndex) {
    const rangeIndex = hours[dayIndex].ranges.length
    updateHours(dayIndex, row => ({ ...row, on: true, ranges: [...row.ranges, '7:00 PM – 9:00 PM'] }))
    setEditingSlot({ dayIndex, rangeIndex, selectedTime: '9:00 PM' })
  }
  function changeSlotEndTime(time) {
    if (!editingSlot) return
    updateHours(editingSlot.dayIndex, row => ({
      ...row,
      ranges: row.ranges.map((range, i) => {
        if (i !== editingSlot.rangeIndex) return range
        const startTime = range.split(' – ')[0]
        return `${startTime} – ${time}`
      }),
    }))
    setEditingSlot(null)
  }
  function requestLeave() {
    if (dirty) {
      setPendingPath(paths.bookings)
      setUnsavedAction('leave')
    }
    else navigate(paths.bookings)
  }
  function guardNavigation(event) {
    if (!dirty) return
    event.preventDefault()
    setPendingPath(event.currentTarget.getAttribute('href') || paths.bookings)
    setUnsavedAction('leave')
  }
  function requestPricingTab() {
    if (dirty) setUnsavedAction('pricing')
    else setActiveTab('pricing')
  }
  function save(onSaved) {
    if (saved || saving) return
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setSaved(true)
      setDirty(false)
      setToast('Availability saved · Your booked calls stay as they are')
      setTimeout(() => setToast(''), 2600)
      if (onSaved) onSaved()
    }, 850)
  }
  function finishUnsavedSave() {
    const action = unsavedAction
    setUnsavedAction('')
    save(() => {
      if (action === 'leave') navigate(pendingPath)
      if (action === 'pricing') setActiveTab('pricing')
    })
  }
  function discardUnsavedChanges() {
    const action = unsavedAction
    setHours(weeklyHoursSeed.map(row => ({ ...row, ranges: [...row.ranges] })))
    setDirty(false)
    setSaved(false)
    setUnsavedAction('')
    if (action === 'leave') navigate(pendingPath)
    if (action === 'pricing') setActiveTab('pricing')
  }
  const monthYear = calendarMonth.getFullYear(); const monthIndex = calendarMonth.getMonth()
  const daysInMonth = new Date(monthYear, monthIndex + 1, 0).getDate(); const firstWeekday = (new Date(monthYear, monthIndex, 1).getDay() + 6) % 7
  const calendarCellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7
  const monthLabel = calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const selectedDatesLabel = selectedRange.start ? (() => {
    const startDate = new Date(monthYear, monthIndex, selectedRange.start, 12); const endDate = new Date(monthYear, monthIndex, selectedRange.end || selectedRange.start, 12)
    const fmt = date => date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    return `${fmt(startDate)} – ${fmt(endDate)} · ${(selectedRange.end || selectedRange.start) - selectedRange.start + 1} ${selectedRange.end === selectedRange.start ? 'day' : 'days'} unavailable`
  })() : 'Select the dates you want to make unavailable'
  const hasBookingConflicts = monthYear === 2026 && monthIndex === 9 && selectedRange.start && selectedRange.start <= 22 && (selectedRange.end || selectedRange.start) >= 21
  function moveCalendarMonth(amount) { setCalendarMonth(new Date(monthYear, monthIndex + amount, 1)); setSelectedRange({ start: null, end: null }); setChoosingEnd(false) }
  function selectCalendarDay(day) {
    if (!choosingEnd || !selectedRange.start) { setSelectedRange({ start: day, end: day }); setChoosingEnd(true); return }
    setSelectedRange(day < selectedRange.start ? { start: day, end: selectedRange.start } : { start: selectedRange.start, end: day }); setChoosingEnd(false)
  }
  function addUnavailable(e) {
    e.preventDefault(); if (!selectedRange.start) return
    const end = selectedRange.end || selectedRange.start
    setUnavailable(current => [...current, { label: calendarMonth.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(), range: `${selectedRange.start}${end !== selectedRange.start ? `–${end}` : ''}`, title: note || 'Unavailable', detail: 'Unavailable all day' }])
    setModal(false); markDirty(); setToast('Unavailable days added'); setTimeout(() => setToast(''), 2200)
  }
  return <CreatorFrame onNavigate={guardNavigation}><div className="creator-page-wrap availability-wrap"><button type="button" className="availability-back" onClick={requestLeave}><ArrowLeft size={13} /> Bookings</button><div className="availability-heading"><div><h1>{unsavedAction ? 'Availability & pricing' : activeTab === 'pricing' ? 'Pricing' : 'Availability'}</h1><p>Set when people can book you, and what your calls cost.</p></div><div className="availability-actions"><label className="timezone-select"><Globe2 size={13} /><select defaultValue="Asia/Kolkata (IST)"><option>Asia/Kolkata (IST)</option><option>Asia/Dubai (GST)</option><option>Europe/London (GMT)</option><option>America/New_York (ET)</option></select><ChevronDown size={12} /></label><button className="save-availability" disabled={saved || saving} onClick={() => save()}>{saving ? 'Saving...' : 'Save availability'}</button></div></div>
    {(dirty || activeTab === 'pricing') && <div className="availability-tabs" role="tablist" aria-label="Availability and pricing"><button type="button" role="tab" aria-selected={activeTab === 'availability'} className={activeTab === 'availability' ? 'active' : ''} onClick={() => setActiveTab('availability')}>Availability</button><button type="button" role="tab" aria-selected={activeTab === 'pricing'} className={activeTab === 'pricing' ? 'active' : ''} onClick={requestPricingTab}>Pricing</button></div>}
    <div className="availability-grid"><section className="weekly-card"><div className="weekly-card-head"><h2>Weekly hours</h2><p>Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.</p></div><div className="weekly-rows">{hours.map((row, i) => <div className={`weekly-row ${row.on ? '' : 'off'}`} key={row.day}><button className={`day-checkbox ${row.on ? 'checked' : ''}`} aria-label={`${row.on ? 'Disable' : 'Enable'} ${row.day}`} onClick={() => updateHours(i, r => ({ ...r, on: !r.on }))}>{row.on && <Check size={11} />}</button><strong>{row.day}</strong><div className="time-slots">{row.on ? row.ranges.map((range, ri) => <span className="time-range-wrap" key={`${row.day}-${ri}`}><button className="time-range" onClick={() => openSlotEditor(i, ri)}>{range}</button>{editingSlot?.dayIndex === i && editingSlot.rangeIndex === ri && <div className="slot-time-popover"><strong>End time</strong><button type="button" className="slot-time-current">{editingSlot.selectedTime}<ChevronDown size={11} /></button><div className="slot-time-options">{endTimeOptions(editingSlot).map(time => <button type="button" key={time} onClick={() => changeSlotEndTime(time)}>{time}</button>)}</div><small>Choose when this time slot ends.</small></div>}</span>) : <span>Unavailable</span>}<button className="add-slot" aria-label={`Add hours for ${row.day}`} onClick={() => addSlot(i)}><Plus size={14} /></button></div><div className="copy-action-wrap"><button className="copy-hours" onClick={() => openCopyPopover(i)}>Copy</button>{copySourceIndex === i && <div className="copy-hours-popover"><strong>Copy {row.day}'s hours to</strong><small>Days that already match will be skipped.</small><div className="copy-days-list">{hours.map((target, targetIndex) => {const same = targetIndex !== i && isSameHours(row, target);const selected = copyTargets.includes(targetIndex);return <label className={`${same ? 'same' : ''} ${targetIndex === i ? 'source' : ''}`} key={target.day}><input type="checkbox" checked={same || selected} disabled={same || targetIndex === i} onChange={() => setCopyTargets(current => selected ? current.filter(index => index !== targetIndex) : [...current, targetIndex])} /><span>{target.day}</span>{same && <small>Already matches</small>}{targetIndex === i && <small>Source</small>}</label>})}</div><div className="copy-popover-actions"><button type="button" onClick={() => setCopySourceIndex(null)}>Cancel</button><button type="button" disabled={!copyTargets.length} onClick={applyCopyHours}>Copy to {copyTargets.length === 1 ? hours[copyTargets[0]].day : `${copyTargets.length} days`}</button></div></div>}</div></div>)}</div><div className="weekly-note"><ShieldCheck size={13} /><span>Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire 48h or 2h before the call.</span></div></section>
      <aside className="availability-aside"><section className="availability-side-card"><h2>Unavailable days</h2><p>No one can book you on these days. If your AI agent is on, it still takes brand calls.</p><div className="unavailable-list">{unavailable.map((item, i) => <div className="unavailable-item" key={`${item.title}-${i}`}><div><small>{item.label}</small><strong>{item.range}</strong></div><span><b>{item.title}</b><small>{item.detail}</small></span><button aria-label={`Remove ${item.title}`} onClick={() => { setUnavailable(cur => cur.filter((_, j) => j !== i)); markDirty() }}><X size={13} /></button></div>)}</div><button className="add-unavailable" onClick={() => setModal(true)}>Add unavailable days</button></section>
        <section className="availability-side-card rules-card"><h2>Booking rules</h2><p>Recommended settings — most creators keep these.</p>{[['Break between calls','15 min'],['Notice before a booking','24 hours'],['Book up to','30 days ahead']].map(([label, val]) => <label className="rule-row" key={label}><span>{label}</span><select defaultValue={val} onChange={markDirty}><option>{val}</option><option>{label === 'Break between calls' ? '30 min' : label === 'Notice before a booking' ? '12 hours' : '60 days ahead'}</option><option>{label === 'Break between calls' ? 'No break' : label === 'Notice before a booking' ? '48 hours' : '14 days ahead'}</option></select></label>)}<button className="reset-recommended" onClick={() => { markDirty(); setToast('Recommended settings restored') }}>Reset to recommended</button></section>
      </aside></div>
      <div className="booking-page-link"><span className="booking-link-icon"><Globe2 size={14} /></span><span><small>Your booking page</small><strong>creator.link/aisha</strong></span><button type="button" onClick={() => { setBookingLinkCopied(true); setTimeout(() => setBookingLinkCopied(false), 1600) }}>{bookingLinkCopied ? 'Copied' : 'Copy'}</button><Link to={paths.book} onClick={guardNavigation}><ExternalLink size={12} />Open</Link></div>
      {toast && <div className={`app-toast ${toast.startsWith('Availability saved') ? 'availability-saved-toast' : ''}`}><CheckCircle2 size={15} />{toast}</div>}
      {unsavedAction && <div className="modal-scrim unsaved-scrim" onClick={e => e.target === e.currentTarget && setUnsavedAction('')}><section className="unsaved-modal" role="dialog" aria-modal="true" aria-labelledby="unsaved-title"><h2 id="unsaved-title">Save changes to availability?</h2><p>{unsavedAction === 'leave' ? "You changed your weekly hours. If you leave now, these changes won't be saved." : "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."}</p><div className="unsaved-modal-actions"><button type="button" className="discard-changes" onClick={discardUnsavedChanges}>Discard</button><button type="button" className="save-changes" onClick={finishUnsavedSave}>{unsavedAction === 'leave' ? 'Save and leave' : 'Save availability'}</button></div><button type="button" className="keep-editing" onClick={() => setUnsavedAction('')}>{unsavedAction === 'leave' ? 'Keep editing' : 'Stay on Availability'}</button></section></div>}
    {modal && <div className="modal-scrim" onClick={e => e.target === e.currentTarget && setModal(false)}><form className="unavailable-modal" onSubmit={addUnavailable}>
      <button type="button" className="modal-close" onClick={() => setModal(false)} aria-label="Close"><X size={16} /></button>
      <h2>Add unavailable days</h2><p>Pick the days you're not available. No one can book you on these days.</p>
      <div className="unavailable-calendar">
        <div className="unavailable-calendar-head"><button type="button" onClick={() => moveCalendarMonth(-1)} aria-label="Previous month"><ChevronLeft size={14} /></button><strong>{monthLabel}</strong><button type="button" onClick={() => moveCalendarMonth(1)} aria-label="Next month"><ChevronRight size={14} /></button></div>
        <div className="unavailable-weekdays">{['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => <span key={day}>{day}</span>)}</div>
        <div className="unavailable-days">{Array.from({ length: calendarCellCount }, (_, cell) => {
          const day = cell - firstWeekday + 1; const valid = day > 0 && day <= daysInMonth; const rangeEnd = selectedRange.end || selectedRange.start
          const inRange = valid && selectedRange.start && day >= selectedRange.start && day <= rangeEnd
          const edge = inRange && (day === selectedRange.start || day === rangeEnd)
          return valid ? <button type="button" key={cell} className={`${inRange ? 'in-range' : ''} ${edge ? 'range-edge' : ''}`} onClick={() => selectCalendarDay(day)}>{day}</button> : <span key={cell} />
        })}</div>
        <div className="existing-block-note">Oct 15–18 · Unavailable (Travelling)</div>
      </div>
      <div className="selected-days-summary"><CalendarDays size={13} /><strong>{selectedDatesLabel}</strong></div>
      <label className="unavailable-note-label">Note for yourself (optional)<input value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note" /></label>
      {hasBookingConflicts && <div className="booking-conflict"><strong><span>⚠</span> 2 booked calls fall on these days</strong><p><b>Ananya Rao</b><small>Wed, Oct 21 · 2:00 PM · Voice</small></p><p><b>Mamearth</b><small>Thu, Oct 22 · 2:00 PM · Video</small></p><div>These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.</div></div>}
      <div className="unavailable-modal-actions"><button type="button" className="unavailable-cancel" onClick={() => setModal(false)}>Cancel</button><button className="unavailable-confirm" disabled={!selectedRange.start}>Add unavailable days</button></div>
    </form></div>}
  </div></CreatorFrame>
}

const requestSeed = [
  { name: 'Priya Sharma', type: 'Video · 30 min', note: '@priya.wellness · First-time booking', price: '₹1,500', expires: 'Respond in 22h', date: 'Thu, Oct 8 · 4:00 – 4:30 PM', initial: 'PS', overlap: '1 other request for this time · the first one you accept gets the slot', handle: '@priya.wellness', fanSince: 'Aug 2026', bookingStatus: 'First-time booking', paymentNote: 'Held safely until you accept. Refunded to Priya automatically if you decline.', message: "Excited to chat about my wellness routine — first time booking! I'd love tips on building a morning habit." },
  { name: 'Rohan Mehta', type: 'Voice · 15 min', note: '@rohan.lifts · Booked 2 calls before', price: '₹800', expires: 'Respond in 40h', date: 'Fri, Oct 9 · 11:00 – 11:15 AM', initial: 'RM', handle: '@rohan.lifts', fanSince: 'May 2026', bookingStatus: 'Returning fan · 2 calls', paymentNote: 'Held safely until you accept. Refunded to Rohan automatically if you decline.', message: 'Quick fitness Q&A, following up on your last reel.' },
]

function BookingsDashboard() {
  const [requests, setRequests] = useState(requestSeed); const [notice, setNotice] = useState(''); const [selectedRequest, setSelectedRequest] = useState(null)
  function respond(name, action) { setRequests(cur => cur.filter(item => item.name !== name)); setSelectedRequest(null); setNotice(`${action} ${name}'s request`); setTimeout(() => setNotice(''), 1800) }
  return <CreatorFrame><div className="creator-page-wrap dashboard-wrap"><div className="bookings-dash-heading"><div><h1>Bookings</h1><p>Manage 1:1 call requests from fans and brands, and your upcoming calls.</p></div><Link to={paths.bookingSetup} className="manage-availability"><CalendarDays size={13} /> Manage availability &amp; Pricing</Link></div>
    <div className="booking-metrics">{[['Total live streams','1,000'],['Total video calls','1,000'],['Total audio calls','1,000'],['Total bookings','1,000']].map(([title, count]) => <article className="booking-metric" key={title}><div className="metric-highlight"><span><Video size={12} /> {title}</span><strong>{count}</strong></div><small><b>↗ +12</b> from last week</small></article>)}</div>
    <div className="booking-dashboard-columns"><div className="booking-primary-column"><section className="response-section"><header><strong>NEEDS YOUR RESPONSE <i>{requests.length}</i></strong><small>Unanswered requests expire after 48h, or 2h before the call</small></header>{requests.length ? requests.map(request => <article className={`request-card ${request.overlap ? 'has-overlap' : ''}`} key={request.name}><div className="request-card-top"><span className="request-avatar">{request.initial}</span><div className="request-client"><div className="request-client-heading"><strong>{request.name}</strong><span>{request.type.startsWith('Video') ? <Video size={10} /> : <Phone size={10} />}{request.type}</span></div><small>{request.note}</small></div><div className="request-price"><strong>{request.price}</strong><span><Clock3 size={9} />{request.expires}</span></div></div><div className="request-date"><CalendarDays size={11} />{request.date}</div>{request.overlap && <div className="request-overlap"><Clock3 size={10} />{request.overlap}</div>}<div className="request-card-actions"><button className="view-request" onClick={() => setSelectedRequest(request)}>View details <ChevronRight size={11} /></button><div><button onClick={() => respond(request.name, 'Declined')}>Decline</button><button className="accept-request" onClick={() => respond(request.name, 'Accepted')}>Accept</button></div></div></article>) : <div className="no-requests">You're all caught up. No pending requests.</div>}</section>
      <section className="upcoming-section"><header><strong>UPCOMING <i>3</i></strong><button onClick={() => setNotice('Showing all upcoming calls')}>View all <ArrowRight size={12} /></button></header>{[
        ['TODAY','5','Kabir Singh','4:00 – 4:30 PM · Video · 30 min · ₹1,500','Starts in 2h 15m'],['WED','6','Ananya Rao','6:00 – 6:15 PM · Voice · 15 min · ₹800',''],['SAT','9','Meera Iyer','12:00 – 12:30 PM · Video · 30 min · ₹1,500',''],
      ].map(([label, date, name, details, badge], i) => <article className="upcoming-call" key={name}><div className={`date-tile ${i === 0 ? 'today' : ''}`}><small>{label}</small><strong>{date}</strong></div><span className="upcoming-avatar">{name[0]}</span><div className="upcoming-info"><strong>{name}</strong><small>{details}</small></div>{badge && <span className="starts-badge"><Clock3 size={9} />{badge}</span>}<button className="more-call" aria-label={`More for ${name}`} onClick={() => setNotice(`More options for ${name}`)}><MoreHorizontal size={15} /></button></article>)}</section></div>
      <aside className="booking-secondary-column"><button className="past-calls" onClick={() => setNotice('Showing past calls')}>Past calls <ChevronRight size={13} /></button><section className="join-window-card"><span className="join-window-top"><b>Next call</b><small>in 2h 15m</small></span><div className="join-caller"><span className="upcoming-avatar">K</span><span><strong>Kabir Singh</strong><small>Today &nbsp; 4:00 PM · Video · 30 min</small></span></div><button disabled>Opens at 3:50 PM</button><small>You can join 10 minutes before the call.</small></section><button className="agent-summary" onClick={() => setNotice('Opening your AI agent summaries')}><span>✧</span><span>Your AI agent spoke with 2<br /> brands — Zomato and Lenskart</span><b>View all <ChevronRight size={12} /></b></button></aside>
    </div>{selectedRequest && <div className="request-detail-overlay" onClick={e => e.target === e.currentTarget && setSelectedRequest(null)}><aside className="request-detail-panel" role="dialog" aria-modal="true" aria-labelledby="request-detail-name"><header className="request-detail-header"><span className="request-detail-avatar">{selectedRequest.initial}</span><span><strong id="request-detail-name">{selectedRequest.name}</strong><small>{selectedRequest.handle} · Fan since {selectedRequest.fanSince}</small></span><button type="button" aria-label="Close request details" onClick={() => setSelectedRequest(null)}><X size={15} /></button></header><div className="request-detail-status"><span>{selectedRequest.bookingStatus}</span><small>{selectedRequest.expires}</small></div><section className="request-detail-section"><h3>Call details</h3><div className="request-detail-row"><Video size={14} /><span><strong>{selectedRequest.type.startsWith('Video') ? 'Video call' : 'Voice call'}</strong><small>{selectedRequest.type.split('·').pop().trim()}</small></span></div><div className="request-detail-row"><CalendarDays size={14} /><span><strong>{selectedRequest.date.split('·')[0].trim()}</strong><small>{selectedRequest.date.split('·').slice(1).join('·').trim()} IST</small></span></div>{selectedRequest.overlap && <div className="request-detail-overlap"><Clock3 size={12} />{selectedRequest.overlap}</div>}</section><section className="request-detail-section payment-detail"><h3>Payment</h3><div className="request-detail-row"><CreditCard size={14} /><span><strong>{selectedRequest.price} paid</strong><small>{selectedRequest.paymentNote}</small></span></div></section><section className="request-message-card"><h3>Message from {selectedRequest.name.split(' ')[0]}</h3><p>“{selectedRequest.message}”</p></section><footer className="request-detail-actions"><button type="button" onClick={() => respond(selectedRequest.name, 'Declined')}>Decline</button><button type="button" className="accept-request" onClick={() => respond(selectedRequest.name, 'Accepted')}>Accept call</button></footer></aside></div>}{notice && <div className="app-toast"><CheckCircle2 size={15} />{notice}</div>}</div></CreatorFrame>
}

function BookingFlow() {
  const navigate = useNavigate(); const [step, setStep] = useState(1); const [day, setDay] = useState(18); const [time, setTime] = useState('10:30 AM'); const [service, setService] = useState('Brand Strategy Session')
  const [monthDate, setMonthDate] = useState(new Date(2026, 11, 1)); const [contact, setContact] = useState({ name: '', email: '' }); const [error, setError] = useState('')
  const [year, monthIndex] = [monthDate.getFullYear(), monthDate.getMonth()]
  const month = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const firstDay = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cellCount = Math.ceil((firstDay + daysInMonth) / 7) * 7
  const bookingDate = new Date(year, monthIndex, day)
  const dateLabel = bookingDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
  const times = ['9:00 AM', '10:30 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']
  function next(e) { e?.preventDefault(); if (step === 1) setStep(2); else if (!contact.name || !/^\S+@\S+\.\S+$/.test(contact.email)) setError('Enter your name and a valid email to continue.'); else navigate(paths.confirmation, { state: { day, time, service, contact, dateLabel } }) }
  return <div className="booking-page"><header className="booking-header"><Brand /><div className="booking-secure"><LockKeyhole size={14} /> Secure booking</div></header><main className="booking-main"><Link className="subtle-back" to={paths.landing}><ArrowLeft size={15} /> Back to website</Link><div className="booking-layout"><section className="booking-left"><div className="creator-intro"><div className="creator-photo">AS</div><div><span className="workspace-label">BOOK A SESSION WITH</span><h1>Aanchal Sharma</h1><p>Brand strategist &amp; creative consultant</p></div></div><div className="booking-steps"><span className={step >= 1 ? 'current' : ''}><i>1</i>Choose a time</span><span className={step >= 2 ? 'current' : ''}><i>2</i>Your details</span></div>
        {step === 1 ? <><div className="service-select"><label className="field-label">Select a service</label><button className="service-choice" onClick={() => setService(service === 'Brand Strategy Session' ? 'Creative Consultation' : 'Brand Strategy Session')}><div className="service-icon"><Video size={18} /></div><div><strong>{service}</strong><small>{service === 'Brand Strategy Session' ? '60 minutes · Online' : '30 minutes · Online'}</small></div><b>{service === 'Brand Strategy Session' ? '₹2,500' : '₹1,200'}</b><ChevronDown size={16} /></button></div>
          <div className="calendar-block"><div className="calendar-head"><div><h2>Select a date</h2><p>Times shown in India Standard Time (IST)</p></div><div className="calendar-nav"><button onClick={() => setMonthDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))} aria-label="Previous month"><ChevronLeft size={16} /></button><button onClick={() => setMonthDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))} aria-label="Next month"><ChevronRight size={16} /></button></div></div><div className="calendar-month">{month}</div><div className="calendar-grid calendar-weekdays">{['SUN','MON','TUE','WED','THU','FRI','SAT'].map(d => <span key={d}>{d}</span>)}</div><div className="calendar-grid calendar-days">{Array.from({ length: cellCount }, (_, i) => { const val = i - firstDay + 1; const outside = val < 1 || val > daysInMonth; const display = val < 1 ? new Date(year, monthIndex, 0).getDate() + val : val > daysInMonth ? val - daysInMonth : val; const past = !outside && new Date(year, monthIndex, val) < new Date(2026, 11, 17); const available = !outside && !past; return <button key={i} disabled={!available} className={`${available ? 'available' : ''} ${val === day && available ? 'chosen' : ''}`} onClick={() => setDay(val)}>{display}</button> })}</div></div>
          <div className="time-block"><div className="calendar-head"><div><h2>Available times</h2><p>{dateLabel}</p></div><span className="timezone"><Globe2 size={13} /> IST</span></div><div className="time-grid">{times.map(t => <button key={t} className={time === t ? 'selected' : ''} onClick={() => setTime(t)}>{t}</button>)}</div></div><button className="button button-dark button-full booking-next" onClick={() => next()}>Continue <ArrowRight size={16} /></button></> : <><button className="step-back" onClick={() => setStep(1)}><ArrowLeft size={15} /> Back to times</button><div className="details-heading"><h2>Your details</h2><p>We'll send your booking confirmation here.</p></div><form className="form-stack details-form" onSubmit={next}><label className="field-label" htmlFor="booking-name">Full name</label><div className="input-wrap"><UserRound size={17} /><input id="booking-name" placeholder="Your name" value={contact.name} onChange={e => setContact({ ...contact, name: e.target.value })} /></div><label className="field-label" htmlFor="booking-email">Email address</label><div className="input-wrap"><Mail size={17} /><input id="booking-email" type="email" placeholder="you@example.com" value={contact.email} onChange={e => setContact({ ...contact, email: e.target.value })} /></div>{error && <p className="inline-error">{error}</p>}<button className="button button-dark button-full">Confirm booking <ArrowRight size={16} /></button></form></>}
      </section><aside className="booking-summary"><div className="summary-photo"><div className="creator-photo large">AS</div><span>CREATOR PROFILE</span></div><div className="summary-body"><span className="workspace-label">BOOKING SUMMARY</span><h2>{service}</h2><p className="summary-creator">with Aanchal Sharma</p><div className="summary-row"><CalendarDays size={16} /><span>{dateLabel}</span></div><div className="summary-row"><Clock3 size={16} /><span>{time} · India Standard Time</span></div><div className="summary-row"><Video size={16} /><span>Online session</span></div><div className="summary-divider"></div><div className="summary-row price-row"><span>Session fee</span><strong>{service === 'Brand Strategy Session' ? '₹2,500' : '₹1,200'}</strong></div><p className="summary-note"><ShieldCheck size={14} /> You won't be charged yet</p></div><div className="summary-footer"><span>Powered by</span><Brand dark /></div></aside></div></main></div>
}

function BookingConfirmation() {
  const location = useLocation(); const data = location.state || { service: 'Brand Strategy Session', day: 18, time: '10:30 AM', contact: { name: 'Aanchal' } }
  return <main className="confirmation-page"><div className="confirm-card"><div className="confirm-check"><Check size={26} /></div><span className="step-label">BOOKING CONFIRMED</span><h1>You're all booked.</h1><p className="confirm-copy">Thanks{data.contact?.name ? `, ${data.contact.name}` : ''}. Your session is confirmed and details are on their way.</p><div className="confirm-details"><strong>{data.service}</strong><span><CalendarDays size={15} /> {data.dateLabel || `December ${data.day}, 2026`} at {data.time}</span><span><Video size={15} /> Online session with Aanchal Sharma</span></div><Link className="button button-dark button-full" to={paths.landing}>Back to website</Link><p className="confirm-ref">Confirmation sent to {data.contact?.email || 'your email address'}</p></div></main>
}

function AppRoutes() {
  return <Routes><Route path={paths.landing} element={<Landing />} /><Route path={paths.auth} element={<AuthStart />} /><Route path={paths.email} element={<EmailAccess />} /><Route path={paths.otp} element={<OtpPage LandingBackdrop={LandingBackdrop} paths={paths} />} /><Route path={paths.profile} element={<ProfileCompletion />} /><Route path={paths.recovery} element={<Recovery />} /><Route path={paths.inbox} element={<Inbox />} /><Route path={paths.preview} element={<CreatorPreview paths={paths} />} /><Route path={paths.bookings} element={<BookingsIntro />} /><Route path={paths.bookingSetup} element={<AvailabilitySettings />} /><Route path={paths.bookingDashboard} element={<BookingsDashboard />} /><Route path={paths.book} element={<BookingFlow />} /><Route path={paths.confirmation} element={<BookingConfirmation />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>
}

export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter> }
