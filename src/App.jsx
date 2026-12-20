import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Ambient3D = lazy(() => import('./Scene3D.jsx'));
const base = import.meta.env.BASE_URL;
const media = (path) => `${base}assets/${path}`;

const scenes = [
  { id: 'slide-01', label: 'Grand reveal', short: 'REVEAL' },
  { id: 'slide-02', label: 'The purpose', short: 'PURPOSE' },
  { id: 'slide-03', label: 'Four personalities', short: 'VOICES' },
  { id: 'slide-04', label: 'Ticket enquiry', short: 'TICKETS' },
  { id: 'slide-05', label: 'The final message', short: 'LEGACY' },
];

const speakers = [
  {
    name: 'BHARAT CHANDAK',
    headline: 'THE SPIRITUAL VOICE & INFLUENCER',
    description: 'A personality associated with spirituality, independent thinking, music and meaningful perspectives.',
    portraitFile: 'bharat-chandak.webp',
    portraitSrc: null,
  },
  {
    name: 'ASHISH BHARATWANSHI',
    headline: 'THE STORYTELLER OF HISTORY',
    description: 'A speaker associated with historical narratives, powerful storytelling and thought-provoking perspectives on history.',
    portraitFile: 'ashish-bharatwanshi.webp',
    portraitSrc: null,
  },
  {
    name: 'ANKITA MEHRA',
    headline: 'THE VOICE OF ADVOCACY',
    description: "A personality associated with advocacy, awareness and the power of using one's voice to create meaningful change.",
    portraitFile: 'ankita-mehra.webp',
    portraitSrc: null,
  },
  {
    name: 'ECLIPSE NOVA',
    headline: 'THE DIGITAL VOICE OF INFLUENCE',
    description: 'A digital creator and influencer with a focus on digital presence, creative expression and perspectives.',
    portraitFile: 'eclipse-nova.webp',
    portraitSrc: null,
  },
];

function Brand({ compact = false }) {
  return (
    <a className={`brand${compact ? ' brand--compact' : ''}`} href="#slide-01" aria-label="TEDxKKWIEER — slide 1">
      <span>TED</span><i>x</i><b>KKWIEER</b>
    </a>
  );
}

function Intro({ onFinish }) {
  const videoRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setLeaving(true);
    window.setTimeout(onFinish, 700);
  }, [onFinish]);

  useEffect(() => {
    videoRef.current?.play().catch(() => setLoading(false));
  }, []);

  return (
    <section className={`intro${leaving ? ' intro--leaving' : ''}`} aria-label="Opening film">
      <video
        ref={videoRef}
        className="intro__video"
        src={media('videos/Stone_breaking_53c809eb_1080p.mp4')}
        poster={media('images/Stone_breaking_53c809eb_poster.optimized.jpg')}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-label="Newly uploaded Sankalpa stone-break opening film"
        onLoadedData={() => setLoading(false)}
        onPlaying={() => setLoading(false)}
        onEnded={finish}
        onError={() => {
          setFailed(true);
          setLoading(false);
        }}
      />
      <div className="intro__shade" />
      <Brand />
      <div className="intro__meta">
        <span className="intro__rule" />
        <span>{failed ? 'OPENING FILM UNAVAILABLE' : loading ? 'PREPARING THE EXPERIENCE' : 'A RESOLVE TAKES SHAPE'}</span>
      </div>
      {failed && <p className="intro__error">The opening video could not load. You can still enter the experience.</p>}
      <button className="intro__skip" type="button" onClick={finish} disabled={leaving}>
        SKIP INTRO <span aria-hidden="true">↗</span>
      </button>
      <div className={`intro__loader${loading ? '' : ' intro__loader--ready'}`} aria-hidden="true"><i /></div>
    </section>
  );
}

function Navigation({ activeScene }) {
  return (
    <header className="navigation">
      <Brand />
      <nav aria-label="Five cinematic scenes">
        {scenes.map((scene, index) => (
          <a
            className={activeScene === scene.id ? 'navigation__link navigation__link--active' : 'navigation__link'}
            href={`#${scene.id}`}
            key={scene.id}
            aria-label={`Slide ${String(index + 1).padStart(2, '0')}: ${scene.label}`}
            aria-current={activeScene === scene.id ? 'location' : undefined}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <i>{scene.short}</i>
          </a>
        ))}
      </nav>
      <span className="navigation__edition">NASHIK <b>·</b> 2027</span>
    </header>
  );
}

function VideoBackdrop({ src, poster, active, className = '' }) {
  const videoRef = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!active) {
      video.pause();
      return;
    }

    video.play().then(() => setUnavailable(false)).catch(() => setUnavailable(true));
    return () => video.pause();
  }, [active]);

  return (
    <>
      <video
        ref={videoRef}
        className={`scene-video ${className}`}
        src={media(`videos/${src}`)}
        poster={media(`images/${poster}`)}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        onError={() => setUnavailable(true)}
      />
      <div className="scene-video__veil" />
      {unavailable && <span className="scene-media-status">MOTION UNAVAILABLE · POSTER STILL SHOWN</span>}
    </>
  );
}

function EmberField({ count = 38 }) {
  return (
    <div className="embers" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i
          key={index}
          style={{
            '--x': `${(index * 47 + 11) % 100}%`,
            '--delay': `${(index * 0.61) % 8}s`,
            '--duration': `${7 + ((index * 7) % 9)}s`,
            '--drift': `${((index * 17) % 70) - 35}px`,
          }}
        />
      ))}
    </div>
  );
}

function SlideShell({ id, index, label, className = '', children }) {
  return (
    <section className={`scene ${className}`} id={id} data-scene={id} aria-label={`Slide ${String(index).padStart(2, '0')}: ${label}`}>
      <div className="scene__index"><span>{String(index).padStart(2, '0')}</span><i />05</div>
      {children}
    </section>
  );
}

function SpeakerCard({ speaker, index }) {
  const [flipped, setFlipped] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const number = String(index + 1).padStart(2, '0');

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--card-tilt-x', `${-y * 5}deg`);
    event.currentTarget.style.setProperty('--card-tilt-y', `${x * 5}deg`);
  };

  const resetPointerTilt = (event) => {
    event.currentTarget.style.setProperty('--card-tilt-x', '0deg');
    event.currentTarget.style.setProperty('--card-tilt-y', '0deg');
  };

  return (
    <motion.article
      className="voice"
      initial={{ opacity: 0, y: 38 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
      whileHover={{ y: -5 }}
    >
      <button
        className={`speaker-card${flipped ? ' speaker-card--flipped' : ''}`}
        type="button"
        aria-pressed={flipped}
        aria-label={`${flipped ? 'Hide' : 'Reveal'} profile for ${speaker.name}`}
        onClick={() => setFlipped((value) => !value)}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointerTilt}
      >
        <span className="speaker-card__flipper">
          <span className="speaker-card__face speaker-card__front" aria-hidden={flipped}>
            <span className="speaker-card__front-number">{number}</span>
            <span className="speaker-card__front-title">A VOICE<br />TO REMEMBER</span>
            <span className="speaker-card__prompt">CLICK TO REVEAL <i aria-hidden="true">↗</i></span>
            <span className="speaker-card__spark speaker-card__spark--one" />
            <span className="speaker-card__spark speaker-card__spark--two" />
            <span className="speaker-card__spark speaker-card__spark--three" />
          </span>
          <span className="speaker-card__face speaker-card__back" aria-hidden={!flipped}>
            <span className="speaker-card__back-index">FEATURED VOICE · {number}</span>
            {speaker.portraitSrc && !portraitFailed ? (
              flipped && (
                <img
                  className="speaker-card__photo"
                  src={speaker.portraitSrc}
                  alt={speaker.name}
                  loading="lazy"
                  decoding="async"
                  onError={() => setPortraitFailed(true)}
                />
              )
            ) : (
              <span className="speaker-card__portrait-pending" role="img" aria-label={`${speaker.name} portrait not supplied`}>
                <i aria-hidden="true" />
                <strong>{portraitFailed ? 'PORTRAIT COULD NOT LOAD' : 'AUTHENTIC PORTRAIT NEEDED'}</strong>
                <small>{speaker.portraitFile}</small>
              </span>
            )}
            <span className="speaker-card__details">
              <strong className="speaker-card__name">{speaker.name}</strong>
              <strong className="speaker-card__headline">{speaker.headline}</strong>
              <span className="speaker-card__description">{speaker.description}</span>
              <small className="speaker-card__editorial">EDITORIAL INTRODUCTION · NOT A VERIFIED CREDENTIAL</small>
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
}

function SpeakerCards() {
  return (
    <div className="voices__profiles">
      {speakers.map((speaker, index) => (
        <SpeakerCard key={speaker.name} speaker={speaker} index={index} />
      ))}
    </div>
  );
}

function BookingEnquiry({ selection, onClose }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const inquiry = `I am interested in a ${selection === 'group' ? 'group ticket' : 'individual ticket'} for TEDxKKWIEER 2027. Please share the verified price, availability and official booking link.`;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setCopied(true);
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = inquiry;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        const successful = document.execCommand('copy');
        textArea.remove();
        if (!successful) {
          setCopyFailed(true);
          return;
        }
        setCopied(true);
      } catch {
        setCopyFailed(true);
      }
    }
  };

  return (
    <div className="enquiry-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="enquiry" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button className="enquiry__close" type="button" onClick={onClose} aria-label="Close enquiry">×</button>
        <span className="eyebrow">BOOKING ENQUIRY · {selection === 'group' ? 'GROUP' : 'INDIVIDUAL'}</span>
        <h2 id="enquiry-title">Your next step<br /><em>starts with a question.</em></h2>
        <p>Ticket pricing, availability, an official booking URL and an event contact were not supplied. No reservation or payment can be made here.</p>
        <div className="enquiry__text">{inquiry}</div>
        <button className="gold-button" type="button" onClick={copyEnquiry}>{copied ? 'ENQUIRY COPIED' : 'COPY ENQUIRY TEXT'} <span>↗</span></button>
        <small>{copied ? 'Copied to clipboard. No booking or payment was created.' : copyFailed ? 'Copy was blocked by the browser. Select the enquiry text above to copy it manually.' : 'Copy this request to send through an official event channel when one is published.'}</small>
      </section>
    </div>
  );
}

function Tickets() {
  const [selection, setSelection] = useState('individual');
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <div className="tickets__copy">
        <span className="eyebrow">FIND YOUR PLACE IN THE ROOM</span>
        <h2>Be part of<br /><em>the conversation.</em></h2>
        <div className="ticket-options" role="group" aria-label="Ticket type">
          <button
            className={selection === 'individual' ? 'ticket-option ticket-option--active' : 'ticket-option'}
            type="button"
            aria-pressed={selection === 'individual'}
            onClick={() => setSelection('individual')}
          >
            <span className="ticket-option__mark">01</span>
            <span><strong>Individual</strong><small>Single attendee</small></span>
            <i aria-hidden="true">↗</i>
          </button>
          <button
            className={selection === 'group' ? 'ticket-option ticket-option--active' : 'ticket-option'}
            type="button"
            aria-pressed={selection === 'group'}
            onClick={() => setSelection('group')}
          >
            <span className="ticket-option__mark">02</span>
            <span><strong>Group</strong><small>Bring your circle</small></span>
            <i aria-hidden="true">↗</i>
          </button>
        </div>
        <div className="ticket-facts">
          <p><span>PRICE</span><b>TO BE ANNOUNCED</b></p>
          <p><span>AVAILABILITY</span><b>NOT CONFIRMED</b></p>
          <p><span>PAYMENT</span><b>NO PAYMENT TAKEN</b></p>
        </div>
        <button className="gold-button" type="button" onClick={() => setEnquiryOpen(true)}>REQUEST BOOKING DETAILS <span>↗</span></button>
        <small className="tickets__disclaimer">Enquiry only. This does not reserve a ticket.</small>
      </div>
      {enquiryOpen && <BookingEnquiry selection={selection} onClose={() => setEnquiryOpen(false)} />}
    </>
  );
}

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activeScene, setActiveScene] = useState('slide-01');
  const [ambientEnabled, setAmbientEnabled] = useState(false);

  const finishIntro = useCallback(() => {
    setIntroComplete(true);
    document.body.classList.remove('intro-active');
    window.location.hash = 'slide-01';
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 760px)');
    const updateAmbient = () => setAmbientEnabled(!reducedMotion.matches && desktop.matches);
    updateAmbient();
    reducedMotion.addEventListener?.('change', updateAmbient);
    desktop.addEventListener?.('change', updateAmbient);
    return () => {
      reducedMotion.removeEventListener?.('change', updateAmbient);
      desktop.removeEventListener?.('change', updateAmbient);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('intro-active', !introComplete);
    return () => document.body.classList.remove('intro-active');
  }, [introComplete]);

  useEffect(() => {
    if (!introComplete) return undefined;
    const targets = document.querySelectorAll('.scene');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveScene(entry.target.id);
      });
    }, { threshold: 0.55 });
    targets.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, [introComplete]);

  useEffect(() => {
    if (!introComplete) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray('.scene');
      panels.forEach((panel) => {
        const video = panel.querySelector('.scene-video');
        const still = panel.querySelector('.scene__still');
        const target = video || still;
        if (target) {
          gsap.fromTo(target, { scale: 1.08, yPercent: -2 }, {
            scale: 1.17,
            yPercent: 2,
            ease: 'none',
            scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          });
        }
        const revealTargets = Array.from(panel.querySelectorAll('.scene-reveal'));
        if (revealTargets.length) {
          gsap.fromTo(revealTargets, { autoAlpha: 0, y: 40 }, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: panel, start: 'top 68%', once: true },
          });
        }
      });
      return () => {};
    });
    return () => mm.revert();
  }, [introComplete]);

  return (
    <>
      {!introComplete && <Intro onFinish={finishIntro} />}
      {introComplete && (
        <>
          <Navigation activeScene={activeScene} />
          {ambientEnabled && (
            <Suspense fallback={null}><Ambient3D /></Suspense>
          )}
          <main className="story" id="story">
            <SlideShell id="slide-01" index={1} label="Grand opening" className="scene--reveal">
              <VideoBackdrop
                src="gemini_generated_video_9256ca63.mp4"
                poster="image_3.optimized.jpg"
                active={introComplete && activeScene === 'slide-01'}
              />
              <EmberField />
              <div className="reveal-layout">
                <div className="reveal-title scene-reveal">
                  <span className="eyebrow"><i /> TEDxKKWIEER 2027 <i /> NASHIK</span>
                  <h1>DARE TO BEGIN</h1>
                  <p>IDEAS IGNITE. ACTION FOLLOWS.</p>
                  <span className="reveal-title__line" />
                  <span className="reveal-title__note">A MOMENT OF INTENTION.<br />A MOVEMENT TOWARD ACTION.</span>
                </div>
                <span className="reveal-layout__side">RESOLVE <i>→</i> ACTION</span>
              </div>
              <a className="scene-next" href="#slide-02" aria-label="Continue to slide 2">SCROLL TO BEGIN <span>↓</span></a>
            </SlideShell>

            <SlideShell id="slide-02" index={2} label="The purpose of Sankalpa" className="scene--purpose">
              <VideoBackdrop
                src="Break_down_of_stones_4f9ab14a_1080p.mp4"
                poster="image_2.optimized.jpg"
                active={introComplete && activeScene === 'slide-02'}
                className="scene-video--purpose"
              />
              <EmberField count={24} />
              <div className="purpose-layout">
                <div className="purpose-heading scene-reveal">
                  <span className="eyebrow">02 / THE PURPOSE</span>
                  <h2>Resolve is<br /><em>the beginning.</em></h2>
                  <p>Sankalpa is determination, purpose and commitment — the courage to turn an idea into action.</p>
                </div>
                <div className="purpose-details">
                  <article className="purpose-block scene-reveal">
                    <span>01 — WHY TEDxKKWIEER</span>
                    <p>To bring together individuals with meaningful ideas, inspiring experiences and different perspectives — and encourage people to think differently and take action.</p>
                  </article>
                  <article className="purpose-block scene-reveal">
                    <span>02 — WHAT A TALK CAN HOLD</span>
                    <ul>
                      <li>Personal experiences</li><li>Innovation</li><li>Courage</li>
                      <li>Leadership</li><li>Transformation</li><li>Ideas worth spreading</li>
                    </ul>
                  </article>
                </div>
              </div>
              <span className="scene-caption">A STORY IS NOT A SPECTACLE. IT IS AN INVITATION TO ACT.</span>
            </SlideShell>

            <SlideShell id="slide-03" index={3} label="Four featured personalities" className="scene--voices">
              <img className="scene__still voices__backdrop" src={media('images/image_4.optimized.jpg')} alt="" loading="lazy" decoding="async" />
              <div className="scene__wash scene__wash--left" />
              <EmberField count={18} />
              <div className="voices-layout">
                <div className="voices-heading scene-reveal">
                  <span className="eyebrow">03 / FOUR PERSONALITIES</span>
                  <h2>Ideas have<br /><em>many voices.</em></h2>
                  <p>Click a card to reveal each voice. Authentic speaker portraits are still needed; the editorial introductions are not verified credentials.</p>
                </div>
                <SpeakerCards />
              </div>
            </SlideShell>

            <SlideShell id="slide-04" index={4} label="Ticket booking enquiry" className="scene--tickets">
              <img
                className="scene__still tickets__backdrop"
                src={media('images/fort-lightning-background.png')}
                alt="A stone fort gateway lit by crimson light, smoke and floating fragments"
                loading="lazy"
                decoding="async"
              />
              <div className="tickets__wash" />
              <div className="tickets__corner" aria-hidden="true">04 <i>—</i> 05</div>
              <Tickets />
              <span className="scene-caption tickets__caption">TICKET ENQUIRY ONLY · PRICING AND AVAILABILITY UNCONFIRMED</span>
            </SlideShell>

            <SlideShell id="slide-05" index={5} label="TEDx purpose and final message" className="scene--final">
              <img className="scene__still final__backdrop" src={media('images/image_1.optimized.jpg')} alt="" loading="lazy" decoding="async" />
              <div className="scene__wash scene__wash--final" />
              <EmberField count={48} />
              <div className="final__content scene-reveal">
                <span className="eyebrow"><i /> 05 / THE IDEA GOES WITH YOU</span>
                <h2>One resolution<br />can change a life.<br /><em>One idea can change<br />a generation.</em></h2>
                <p>Ideas are only the beginning. Determination gives them direction, courage gives them strength, and action gives them meaning.</p>
                <div className="final__signature"><Brand compact /><span>SANKALPA · 18 MARCH 2027 · NASHIK</span></div>
                <div className="final__links">
                  <a href="#slide-01">RETURN TO THE BEGINNING <span>↗</span></a>
                  <span>OFFICIAL CONTACT AND SOCIAL LINKS NOT PROVIDED</span>
                </div>
              </div>
              <span className="final__orb" aria-hidden="true" />
            </SlideShell>
          </main>
        </>
      )}
    </>
  );
}

export default App;
