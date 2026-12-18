import { useState } from 'react'
import { ArrowRight, Check, Image as ImageIcon, LockKeyhole, Play } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import yogaCover from '../../assets/creator-yoga.png'
import creatorAvatar from '../../assets/creator-avatar.png'
import './creator-preview.css'

const looks = [
  { name: 'Purple', value: '#6034ff' },
  { name: 'Charcoal', value: '#24232a' },
  { name: 'Orange', value: '#ff5a0a' },
  { name: 'Red', value: '#f33129' },
]
const fonts = ['Geist', 'Figtree', 'DM Sans', 'Urbanist']

function YogaCover() {
  return <div className="website-yoga-cover" aria-label="Yoga at sunset">
    <img src={yogaCover} alt="" />
    <span className="cover-play"><Play size={15} fill="currentColor" /></span>
  </div>
}

function CreatorSite({ accent, fontFamily, profile }) {
  return <div className="creator-site" style={{ '--site-accent': accent, fontFamily }}>
    <nav className="creator-site-nav"><div className="site-menu"><span className="site-menu-active">Home</span><span>Exclusive</span></div><div className="site-account"><button>Log in</button><button className="site-join">Join</button></div></nav>
    <div className="creator-site-content">
      <div className="site-top-grid">
        <div className="site-left-col">
          <YogaCover />
          <section className="site-profile-card">
            <div className="site-profile-avatar">{profile?.photo ? <img src={profile.photo} alt="" /> : <img src={creatorAvatar} alt="" />}</div>
            <div className="site-profile-heading"><div><strong>{profile?.firstName || 'Maya'} {profile?.lastName || 'Chen'}</strong><small>@{profile?.username || 'maya'}</small></div><span className="site-tag">Public</span></div>
            <p>Yoga teacher &amp; wellness coach · Slow living advocate. Sharing the practices that help me feel grounded and strong.</p>
            <div className="site-profile-actions"><button className="site-follow">Send Enquiry</button><button>Connect <ArrowRight size={10} /></button></div>
          </section>
          <section className="site-highlights"><strong>Highlights</strong><div>{['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel'].map((item, i) => <span key={item}><i className={'highlight-orb orb-' + i} />{item}</span>)}</div></section>
        </div>
        <section className="site-feed">
          <div className="feed-audience"><button><span>All</span></button><button className="active">Members Only</button><button>Public</button></div>
          <div className="feed-section-title"><strong>Recent</strong><button>⋮</button></div>
          <article className="feed-post">
            <div className="feed-post-meta"><span>↗ Pinned</span><small>1h ago</small></div>
            <div className="feed-mosaic"><div className="feed-tile feed-tile-large"><ImageIcon /></div><div className="feed-tile"><ImageIcon /></div><div className="feed-tile"><ImageIcon /></div><div className="feed-tile"><ImageIcon /></div><div className="feed-tile feed-tile-more">+3</div></div>
            <p>Sunday market haul + what's in my studio bag this week</p>
          </article>
          <article className="feed-text-post"><small>3h ago</small><p>Three things I wish someone told me before my first year of teaching. Three years later, I still look up a few students' bodies, rest is a practice not a reward, and the best advice is to keep moving.</p><button>See more</button></article>
          <article className="feed-post feed-second-post">
            <div className="feed-post-meta"><span>Studio shoot</span><small>1h ago</small></div>
            <div className="feed-mosaic feed-mosaic-wide"><div className="feed-tile feed-tile-large"><ImageIcon /></div><div className="feed-tile"><ImageIcon /></div><div className="feed-tile"><ImageIcon /></div></div>
            <p>Studio shoot</p>
          </article>
        </section>
        <div className="site-right-col">
          <section className="site-live-card"><span className="live-label">◉ UPCOMING EVENT</span><h3>Live Q&amp;A: Building a<br/>Slow Morning Routine</h3><button>Set Reminder <ArrowRight size={9} /></button></section>
          <section className="site-subs-head"><strong>Subscriptions</strong><span>View all</span></section>
          <article className="site-product"><div className="product-image"><ImageIcon size={18} /></div><div><strong>Community</strong><b>₹199 /mo</b><small>Community posts &amp; Live</small></div><button>Subscribe</button></article>
          <article className="site-product"><div className="product-image product-image-two"><ImageIcon size={18} /></div><div><strong>Inner Circle</strong><b>₹599 /mo</b><small>Everything + 1:1 access</small></div><button>Subscribe</button></article>
        </div>
      </div>
    </div>
  </div>
}

export default function CreatorPreview({ paths }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [selectedColor, setSelectedColor] = useState(looks[0])
  const [selectedFont, setSelectedFont] = useState(fonts[0])
  const profile = location.state || {}
  const websiteProfile = profile

  return <main className="website-customizer" style={{ '--selected-accent': selectedColor.value }}>
    <header className="customizer-heading"><h1>Here's your website</h1><p>Preview and customize the look — you can always change this later.</p></header>
    <div className="customizer-layout">
      <section className="website-preview-selected" aria-label="Website preview">
        <div className="website-browser-bar"><div className="browser-dots"><i/><i/><i/></div><span>creators.app/{websiteProfile.username || 'aanya'}</span></div>
        <CreatorSite accent={selectedColor.value} fontFamily={selectedFont} profile={websiteProfile}/>
      </section>
      <aside className="customizer-options">
        <section className="customizer-card look-card"><h2>Make it yours</h2><p>Pick a look for your site. You can change this anytime.</p>
          <span className="customizer-label">Color</span><div className="color-options">{looks.map(look => <button key={look.name} aria-label={look.name} title={look.name} className={selectedColor.name === look.name ? 'selected' : ''} style={{ '--swatch': look.value }} onClick={() => setSelectedColor(look)}/>)}</div>
          <span className="customizer-label font-label">Font</span><div className="font-options">{fonts.map(font => <button className={selectedFont === font ? 'selected' : ''} key={font} onClick={() => setSelectedFont(font)}><span>Aa</span>{font}</button>)}</div>
        </section>
        <section className="customizer-card value-card"><p><LockKeyhole size={14}/>Post exclusive content for your subscribers</p><p><LockKeyhole size={14}/>Sell memberships &amp; one-off unlocks</p><p><Check size={14}/>Replace every other bio link with this one</p></section>
      </aside>
    </div>
    <div className="customizer-actions"><button className="complete-build" onClick={() => navigate(paths.bookingDashboard, { state: profile })}>Complete Building the Website</button><button className="skip-dashboard" onClick={() => navigate(paths.bookingDashboard, { state: profile })}>Skip to Dashboard</button></div>
  </main>
}
