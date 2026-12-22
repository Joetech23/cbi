'use client'

import Link from 'next/link'
import { Briefcase, Send, HeartHandshake, ArrowRight, CalendarClock, MapPin, Clock } from 'lucide-react'
import PageHero from '@/components/layout/PageHero'
import { OPEN_JOBS, OPEN_ROLE_COUNT, VOLUNTEER_OPEN } from '@/lib/jobs'

const BENEFITS = [
  { title: 'Purposeful Work',       desc: "Every role directly contributes to humanitarian programs for Nigeria's most vulnerable." },
  { title: 'Professional Growth',   desc: 'Access to international training, capacity development, and mentoring programs.' },
  { title: 'Collaborative Culture', desc: 'Work with passionate colleagues and 35+ global partner organisations.' },
  { title: 'Field Experience',      desc: 'Direct community engagement across 10 states in Nigeria.' },
  { title: 'Learning Environment',  desc: 'Continuous development through structured systems, peer learning, and feedback.' },
  { title: 'Safe Workplace',        desc: 'Committed to staff welfare, security, and work-life balance in all offices.' },
]

const DEPARTMENTS = [
  'Programs & Implementation',
  'Monitoring, Evaluation & Learning (MEAL)',
  'Finance & Administration',
  'Logistics & Supply Chain',
  'Human Resources',
  'Information & Communications (ICT)',
]

const STEPS = [
  { step: '01', title: 'Prepare your documents', desc: 'CV, a tailored cover letter, and relevant certifications or credentials.' },
  { step: '02', title: 'Send your application',  desc: 'Email to careers@cbi.ngo with the position title in the subject line.' },
  { step: '03', title: "We'll be in touch",     desc: 'Shortlisted candidates are contacted within 10 working days for an interview.' },
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        tag="Careers"
        headline="Build a career with"
        emph="purpose."
        sub="Join a team of passionate professionals working at the intersection of humanitarian response, community development, and lasting change in Nigeria."
      />

      {/* ── Call for Volunteers banner ── */}
      {VOLUNTEER_OPEN && (
      <section className="vol-banner-section" style={{ background: 'white' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="vol-banner" style={{
            position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(120deg, #010278 0%, #0102F1 100%)',
            borderRadius: 24, padding: '48px 52px',
            display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'center',
          }}>
            {/* Glow */}
            <div aria-hidden style={{ position: 'absolute', top: -80, right: -60, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,132,0,0.28), transparent 70%)' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,132,0,0.16)', border: '1px solid rgba(255,132,0,0.45)', borderRadius: 100, padding: '5px 14px', marginBottom: 18 }}>
                <CalendarClock size={13} color="#ff8400" />
                <span style={{ fontFamily: 'var(--font-jakarta, sans-serif)', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#ff8400' }}>Now Recruiting · Deadline 7th July, 2026</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-playfair, Georgia, serif)', fontSize: 'clamp(24px,3vw,38px)', fontWeight: 700, color: 'white', lineHeight: 1.1, letterSpacing: '-0.02em', margin: '0 0 14px' }}>
                Call for <em style={{ fontStyle: 'italic', color: '#ff8400' }}>Volunteers</em>
              </h2>
              <p style={{ fontFamily: 'var(--font-jakarta, sans-serif)', fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, maxWidth: 620, margin: '0 0 28px' }}>
                Care Best Initiative is a women-led and youth-driven non-profit saving lives and restoring dignity across the North-East, North-Central and North-West of Nigeria. We&apos;re inviting passionate volunteers to serve their communities across health, nutrition, WASH, education, protection and more.
              </p>
              <Link href="/careers/volunteer" className="vol-banner-btn" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10, padding: '15px 32px',
                background: '#ff8400', color: '#010278', borderRadius: 12,
                fontFamily: 'var(--font-jakarta, sans-serif)', fontSize: 15, fontWeight: 800,
                textDecoration: 'none', boxShadow: '0 10px 30px rgba(255,132,0,0.35)', transition: 'all 200ms',
              }}>
                Apply to Volunteer <ArrowRight size={17} />
              </Link>
            </div>

            <div className="vol-banner-icon" style={{ position: 'relative', zIndex: 1, width: 150, height: 150, borderRadius: 28, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HeartHandshake size={68} color="#ff8400" strokeWidth={1.4} />
            </div>
          </div>
        </div>
        <style>{`
          .vol-banner-section { padding: 56px 80px 8px; }
          .vol-banner-btn:hover { transform: translateY(-2px); box-shadow: 0 16px 38px rgba(255,132,0,0.45) !important; }
          @media (max-width: 860px) {
            .vol-banner-section { padding: 40px 24px 0 !important; }
            .vol-banner      { grid-template-columns: 1fr !important; padding: 36px 28px !important; gap: 24px !important; }
            .vol-banner-icon { display: none !important; }
          }
        `}</style>
      </section>
      )}

      {/* Open positions — empty state */}
      <section className="careers-open" style={{ background: 'white' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', gap: 24, flexWrap: 'wrap', marginBottom: 32,
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ display: 'block', width: 24, height: 1, background: '#ff8400' }} />
                <span style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: '#ff8400',
                }}>Open Positions</span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-playfair, Georgia, serif)',
                fontSize: 'clamp(20px,2.4vw,30px)', fontWeight: 700,
                color: '#010278', letterSpacing: '-0.025em',
              }}>Current openings</h2>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 14,
              background: '#f8fafc', border: '1px solid rgba(1,2,241,0.08)',
              borderRadius: 12, padding: '14px 22px',
            }}>
              <Briefcase size={18} color="#0102F1" />
              <div>
                <p style={{
                  fontFamily: 'var(--font-space, monospace)',
                  fontSize: 18, fontWeight: 700, color: '#010278', lineHeight: 1,
                }}>{OPEN_ROLE_COUNT}</p>
                <p style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 11, color: '#94a3b8', fontWeight: 700, marginTop: 4,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>{OPEN_ROLE_COUNT === 1 ? 'Open position' : 'Open positions'}</p>
              </div>
            </div>
          </div>

          {/* Open roles */}
          {OPEN_ROLE_COUNT > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {OPEN_JOBS.map(job => (
                <Link key={job.slug} href={`/careers/${job.slug}`} className="job-card" style={{
                  display: 'block', textDecoration: 'none', color: 'inherit',
                  background: 'white', borderRadius: 16, padding: '28px 32px',
                  border: '1px solid rgba(1,2,241,0.10)',
                  borderLeft: '4px solid #0102F1',
                  boxShadow: '0 4px 20px rgba(1,2,241,0.05)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
                    <div style={{ minWidth: 0, flex: '1 1 420px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: 6,
                          background: 'rgba(255,132,0,0.12)', border: '1px solid rgba(255,132,0,0.4)',
                          color: '#b35c00', borderRadius: 100, padding: '4px 12px',
                          fontFamily: 'var(--font-jakarta, sans-serif)',
                          fontSize: 9.5, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase',
                        }}>
                          <span className="anim-pulse-dot" style={{ width: 5, height: 5, borderRadius: '50%', background: '#ff8400' }} />
                          Now Hiring
                        </span>
                        {job.titleTail && (
                          <span style={{
                            background: 'rgba(1,2,241,0.07)', color: '#0102F1', borderRadius: 100,
                            padding: '4px 12px', fontFamily: 'var(--font-jakarta, sans-serif)',
                            fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase',
                          }}>{job.titleTail.replace(/[()]/g, '')}</span>
                        )}
                      </div>

                      <h3 style={{
                        fontFamily: 'var(--font-playfair, Georgia, serif)',
                        fontSize: 'clamp(20px,2.2vw,26px)', fontWeight: 700,
                        color: '#010278', margin: '0 0 6px', letterSpacing: '-0.02em', lineHeight: 1.15,
                      }}>{job.title}</h3>

                      <p style={{
                        fontFamily: 'var(--font-jakarta, sans-serif)',
                        fontSize: 13.5, color: '#64748b', lineHeight: 1.6, margin: '0 0 16px', maxWidth: 560,
                      }}>{job.summary}</p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px' }}>
                        {[
                          { Icon: MapPin,        text: job.location },
                          { Icon: Clock,         text: job.duration },
                          { Icon: CalendarClock, text: `Closes ${job.deadline}` },
                        ].map(m => (
                          <span key={m.text} style={{
                            display: 'inline-flex', alignItems: 'center', gap: 6,
                            fontFamily: 'var(--font-jakarta, sans-serif)',
                            fontSize: 12.5, fontWeight: 600, color: '#475569',
                          }}>
                            <m.Icon size={13} color="#0102F1" /> {m.text}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="job-cta" style={{
                      display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0,
                      padding: '13px 26px', background: '#0102F1', color: 'white',
                      borderRadius: 8, fontFamily: 'var(--font-jakarta, sans-serif)',
                      fontSize: 14, fontWeight: 700,
                      boxShadow: '0 4px 12px rgba(1,2,241,0.20)',
                    }}>
                      View Details <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div style={{
              background: '#f8fafc', borderRadius: 16, padding: '56px 40px',
              textAlign: 'center', border: '1px solid rgba(1,2,241,0.07)',
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16,
                background: 'rgba(1,2,241,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                <Briefcase size={24} color="#0102F1" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-playfair, Georgia, serif)',
                fontSize: 20, fontWeight: 700, color: '#010278', marginBottom: 10,
              }}>Applications are closed.</h3>
              <p style={{
                fontFamily: 'var(--font-jakarta, sans-serif)',
                fontSize: 14.5, color: '#64748b', lineHeight: 1.7,
                maxWidth: 520, margin: '0 auto',
              }}>
                Our recent recruitment round has now closed and we are no longer accepting
                applications. Thank you to everyone who applied — shortlisted candidates are
                contacted directly. New openings are posted here as they arise.
              </p>
            </div>
          )}

          {/* Unsolicited applications */}
          <div style={{
            marginTop: 20, padding: '22px 28px', background: '#f8fafc',
            borderRadius: 14, border: '1px solid rgba(1,2,241,0.07)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 20, flexWrap: 'wrap',
          }}>
            <p style={{
              fontFamily: 'var(--font-jakarta, sans-serif)',
              fontSize: 13.5, color: '#64748b', lineHeight: 1.6, margin: 0, maxWidth: 520,
            }}>
              Don&apos;t see a role that fits? We always welcome exceptional talent — send us your CV and we&apos;ll reach out when a matching role opens.
            </p>
            <a href="mailto:careers@cbi.ngo" className="job-unsolicited" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0,
              padding: '12px 24px', background: 'white', color: '#0102F1',
              border: '1.5px solid rgba(1,2,241,0.25)',
              borderRadius: 8, fontSize: 13.5, fontWeight: 700,
              textDecoration: 'none', fontFamily: 'var(--font-jakarta, sans-serif)',
            }}>Send Unsolicited Application <Send size={14} /></a>
          </div>
        </div>
        <style>{`
          .careers-open { padding: 64px 80px; }
          .job-card { transition: transform 220ms cubic-bezier(0.16,1,0.3,1), box-shadow 220ms, border-color 220ms; }
          .job-card:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(1,2,241,0.14); border-color: rgba(1,2,241,0.25); }
          .job-card:hover .job-cta { background: #3335f3; }
          .job-cta { transition: background 180ms; }
          .job-unsolicited { transition: background 160ms, border-color 160ms; }
          .job-unsolicited:hover { background: rgba(1,2,241,0.05); border-color: rgba(1,2,241,0.45); }
          @media (max-width: 768px) {
            .careers-open { padding: 48px 24px !important; }
            .job-card    { padding: 24px 22px !important; }
            .job-cta     { width: 100%; justify-content: center; }
          }
        `}</style>
      </section>

      {/* Benefits */}
      <section className="careers-benefits" style={{ background: '#f8fafc' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span style={{ display: 'block', width: 24, height: 1, background: '#ff8400' }} />
              <span style={{
                fontFamily: 'var(--font-jakarta, sans-serif)',
                fontSize: 10, fontWeight: 700, letterSpacing: '0.2em',
                textTransform: 'uppercase', color: '#ff8400',
              }}>Why CBI</span>
            </div>
            <h2 style={{
              fontFamily: 'var(--font-playfair, Georgia, serif)',
              fontSize: 'clamp(20px,2.4vw,30px)', fontWeight: 700,
              color: '#010278', letterSpacing: '-0.025em',
            }}>Why professionals choose us.</h2>
          </div>

          <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
            {BENEFITS.map(b => (
              <div key={b.title} style={{
                padding: 26, background: 'white', borderRadius: 14,
                border: '1px solid rgba(1,2,241,0.07)',
                transition: 'all 220ms ease',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-4px)'
                  el.style.boxShadow = '0 10px 28px rgba(1,2,241,0.10)'
                  el.style.borderColor = 'rgba(255,132,0,0.35)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'none'
                  el.style.boxShadow = 'none'
                  el.style.borderColor = 'rgba(1,2,241,0.07)'
                }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', background: '#fff3e0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 14,
                }}>
                  <span style={{ color: '#7a3d00', fontWeight: 700, fontSize: 14 }}>✓</span>
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 16, fontWeight: 700, color: '#010278', marginBottom: 8,
                }}>{b.title}</h3>
                <p style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 13.5, color: '#64748b', lineHeight: 1.65,
                }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .careers-benefits { padding: 80px 80px; }
          @media (max-width: 1024px) { .benefits-grid { grid-template-columns: repeat(2,1fr) !important; } }
          @media (max-width: 640px)  {
            .careers-benefits { padding: 56px 24px !important; }
            .benefits-grid    { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* Departments + Apply */}
      <section className="careers-apply" style={{ background: 'white' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div className="apply-grid" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start',
          }}>
            {/* Departments */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ display: 'block', width: 24, height: 1, background: '#ff8400' }} />
                <span style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: '#ff8400',
                }}>Departments</span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-playfair, Georgia, serif)',
                fontSize: 'clamp(20px,2.4vw,30px)', fontWeight: 700,
                color: '#010278', letterSpacing: '-0.025em', marginBottom: 28,
              }}>Where you could work.</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {DEPARTMENTS.map(d => (
                  <div key={d} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 18px', background: '#f8fafc',
                    borderRadius: 10, border: '1px solid rgba(1,2,241,0.07)',
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff8400' }} />
                    <span style={{
                      fontFamily: 'var(--font-jakarta, sans-serif)',
                      fontSize: 14, fontWeight: 600, color: '#000000',
                    }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How to apply */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ display: 'block', width: 24, height: 1, background: '#ff8400' }} />
                <span style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.2em',
                  textTransform: 'uppercase', color: '#ff8400',
                }}>How to Apply</span>
              </div>
              <h2 style={{
                fontFamily: 'var(--font-playfair, Georgia, serif)',
                fontSize: 'clamp(20px,2.4vw,30px)', fontWeight: 700,
                color: '#010278', letterSpacing: '-0.025em', marginBottom: 28,
              }}>Three simple steps.</h2>

              {STEPS.map(s => (
                <div key={s.step} style={{ display: 'flex', gap: 20, marginBottom: 24 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: '#0102F1',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{
                      color: '#ff8400',
                      fontFamily: 'var(--font-space, monospace)',
                      fontSize: 13, fontWeight: 700,
                    }}>{s.step}</span>
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-jakarta, sans-serif)',
                      fontSize: 15, fontWeight: 700, color: '#010278', marginBottom: 4,
                    }}>{s.title}</h3>
                    <p style={{
                      fontFamily: 'var(--font-jakarta, sans-serif)',
                      fontSize: 13.5, color: '#64748b', lineHeight: 1.65,
                    }}>{s.desc}</p>
                  </div>
                </div>
              ))}

              <div style={{
                marginTop: 8, padding: 20, background: '#f8fafc',
                borderRadius: 12, border: '1px solid rgba(1,2,241,0.08)',
              }}>
                <p style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 10, fontWeight: 700, color: '#94a3b8',
                  letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4,
                }}>Applications email</p>
                <a href="mailto:careers@cbi.ngo" style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 15, fontWeight: 700, color: '#0102F1',
                  textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6,
                  transition: 'color 150ms',
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#ff8400'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#0102F1'}
                >careers@cbi.ngo →</a>
                <p style={{
                  fontFamily: 'var(--font-jakarta, sans-serif)',
                  fontSize: 11.5, color: '#94a3b8', marginTop: 10, lineHeight: 1.5,
                }}>CBI is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all staff.</p>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          .careers-apply { padding: 80px 80px; }
          @media (max-width: 900px) {
            .careers-apply { padding: 56px 24px !important; }
            .apply-grid    { grid-template-columns: 1fr !important; gap: 48px !important; }
          }
        `}</style>
      </section>
    </>
  )
}
