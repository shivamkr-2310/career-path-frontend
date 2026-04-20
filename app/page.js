'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import HeroCanvas from '@/components/HeroCanvas';
import { Show, SignInButton, SignUpButton } from '@clerk/nextjs';

/* ── tiny hook: fires once when element enters viewport ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── animated section wrapper ── */
function Reveal({ children, delay = 0, direction = 'up' }) {
  const [ref, visible] = useInView();
  const transforms = { up: 'translateY(40px)', down: 'translateY(-40px)', left: 'translateX(-40px)', right: 'translateX(40px)' };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : transforms[direction],
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

/* ── animated counter ── */
function Counter({ end, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(end / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [visible, end]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHeroVisible(true), 80); return () => clearTimeout(t); }, []);

  const features = [
    { icon: '🤖', title: 'AI Analysis', desc: 'Deep personalised insights into your professional potential using Google Gemini AI.' },
    { icon: '📊', title: 'Skill Gap', desc: 'Identify exactly what skills you need to learn to reach your career goals.' },
    { icon: '🗺️', title: 'Roadmaps', desc: 'Actionable step-by-step guides tailored to your chosen career path.' },
    { icon: '🎓', title: 'Stream Advice', desc: 'For 10th graders: get personalised Science / Commerce / Arts recommendations.' },
    { icon: '📈', title: 'Match %', desc: 'See how well each career aligns with your unique skill and personality profile.' },
    { icon: '⚡', title: 'Instant Results', desc: 'Complete the 10-question assessment and get a detailed report in seconds.' },
  ];

  const steps = [
    { num: '01', title: 'Create Account', desc: 'Register in seconds with just your name and email.' },
    { num: '02', title: 'Set Your Profile', desc: 'Tell us your education level, stream, and course.' },
    { num: '03', title: 'Take the Test', desc: 'Answer 10 AI-generated questions tailored to you.' },
    { num: '04', title: 'Get Your Roadmap', desc: 'Receive career matches and a step-by-step action plan.' },
  ];



  const testimonials = [
    { name: 'Priya S.', level: '12th Science', text: 'The AI suggested Software Engineering and it was spot on. The roadmap helped me prepare for college entrance exams with a clear plan.' },
    { name: 'Rahul M.', level: 'B.Tech CSE', text: 'I was confused between data science and web dev. CareerPath gave me a 92% match for Data Science with a clear reason. Love it!' },
    { name: 'Ananya K.', level: '10th Standard', text: 'Got a personalised stream recommendation — Science was suggested and I totally agree. Great tool for students like me.' },
  ];

  return (
    <main>
      {/* ════════════ HERO ════════════ */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '110px 24px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* ── Particle network canvas ── */}
        <HeroCanvas />

        {/* ── Aurora / mesh gradient background ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: [
            'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(99,102,241,0.18) 0%, transparent 65%)',
            'radial-gradient(ellipse 60% 50% at 80% 20%, rgba(167,139,250,0.14) 0%, transparent 60%)',
            'radial-gradient(ellipse 70% 50% at 50% 90%, rgba(99,102,241,0.1) 0%, transparent 55%)',
          ].join(', '),
          animation: 'auroraShift 12s ease-in-out infinite alternate',
        }} />

        {/* ── Subtle dot-grid overlay ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, var(--primary) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          opacity: 0.07,
          maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)',
        }} />

        {/* ── Floating orb 1 ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '12%', left: '6%', zIndex: 0, pointerEvents: 'none',
          width: '420px', height: '420px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'floatOrb1 9s ease-in-out infinite',
        }} />

        {/* ── Floating orb 2 ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', bottom: '10%', right: '5%', zIndex: 0, pointerEvents: 'none',
          width: '340px', height: '340px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.2) 0%, transparent 70%)',
          filter: 'blur(45px)',
          animation: 'floatOrb2 11s ease-in-out infinite',
        }} />

        {/* ── Floating orb 3 (small accent) ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: '55%', left: '72%', zIndex: 0, pointerEvents: 'none',
          width: '200px', height: '200px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          filter: 'blur(30px)',
          animation: 'floatOrb3 7s ease-in-out infinite',
        }} />

        {/* ── Hero content ── */}
        <div style={{
          position: 'relative', zIndex: 1,
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'none' : 'translateY(32px)',
          transition: 'opacity 0.9s cubic-bezier(0.4,0,0.2,1), transform 0.9s cubic-bezier(0.4,0,0.2,1)',
          maxWidth: '860px',
        }}>
          {/* Pill badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '7px 18px',
            background: 'var(--bg-badge)',
            border: '1px solid var(--border-option-selected)',
            borderRadius: '999px',
            fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-badge)',
            marginBottom: '28px',
            animation: heroVisible ? 'badgePop 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.2s both' : 'none',
          }}>
            <span style={{
              width: '8px', height: '8px',
              background: 'var(--primary)', borderRadius: '50%', display: 'inline-block',
              animation: 'pulse 1.8s ease-in-out infinite',
            }} />
            Powered by Google Gemini AI
          </div>

          <h1 style={{
            fontSize: 'clamp(2.6rem, 6vw, 4.4rem)',
            marginBottom: '1.4rem', lineHeight: 1.08,
            animation: heroVisible ? 'fadeSlideUp 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s both' : 'none',
          }}>
            Discover Your<br />
            <span className="gradient-text" style={{ display: 'inline-block', animation: 'gradientShimmer 4s linear infinite' }}>
              Dream Career
            </span>{' '}with AI
          </h1>

          <p style={{
            fontSize: '1.2rem', color: 'var(--text-muted)',
            marginBottom: '2.6rem', lineHeight: 1.75,
            maxWidth: '600px', margin: '0 auto 2.6rem',
            animation: heroVisible ? 'fadeSlideUp 0.8s cubic-bezier(0.4,0,0.2,1) 0.25s both' : 'none',
          }}>
            Our advanced system analyses your skills, interests, and personality to deliver
            personalised career paths and step-by-step roadmaps — in seconds.
          </p>

          <div style={{
            display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap',
            animation: heroVisible ? 'fadeSlideUp 0.8s cubic-bezier(0.4,0,0.2,1) 0.4s both' : 'none',
          }}>
            <Show when="signed-out">
              <SignUpButton mode="modal">
                <button className="btn-primary" style={{ fontSize: '1.05rem', padding: '15px 34px', borderRadius: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Start Free Assessment →
                </button>
              </SignUpButton>
              <SignInButton mode="modal">
                <button className="nav-link" style={{
                  padding: '15px 32px', borderRadius: '14px',
                  border: '1.5px solid var(--border-color)', fontWeight: 600,
                  background: 'var(--bg-card)', display: 'inline-block', cursor: 'pointer', fontFamily: 'inherit', color: 'inherit'
                }}>
                  Sign In
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <Link href="/dashboard">
                <button className="btn-primary" style={{ fontSize: '1.05rem', padding: '15px 34px', borderRadius: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Go to Dashboard →
                </button>
              </Link>
            </Show>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: '28px', left: '50%',
          transform: 'translateX(-50%)',
          animation: 'bounce 2.2s ease-in-out infinite',
          color: 'var(--text-subtle)', fontSize: '1.3rem', zIndex: 1,
          opacity: heroVisible ? 0.7 : 0,
          transition: 'opacity 1s ease 1.2s',
        }}>↓</div>

      </section>




      {/* ════════════ FEATURES ════════════ */}
      <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '14px' }}>
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '540px', margin: '0 auto' }}>
              Powerful AI tools combined with an intuitive interface to guide your career decisions.
            </p>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {features.map(({ icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.08} direction={i % 2 === 0 ? 'left' : 'right'}>
              <div className="glass-card" style={{ padding: '32px 28px', height: '100%' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '16px' }}>{icon}</div>
                <h3 style={{ marginBottom: '12px', fontSize: '1.15rem' }}>{title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════════════ HOW IT WORKS ════════════ */}
      <section style={{ padding: '100px 24px', background: 'var(--bg-step)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '14px' }}>
                How It <span className="gradient-text">Works</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                Four simple steps to your personalised career roadmap.
              </p>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '28px', position: 'relative' }}>
            {steps.map(({ num, title, desc }, i) => (
              <Reveal key={num} delay={i * 0.12}>
                <div className="glass-card" style={{ padding: '32px', textAlign: 'center', position: 'relative' }}>
                  <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem', margin: '0 auto 20px' }}>
                    {num}
                  </div>
                  <h3 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════ TESTIMONIALS ════════════ */}
      <section style={{ padding: '100px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '14px' }}>
              What Students <span className="gradient-text">Say</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Real results from real students across India.</p>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map(({ name, level, text }, i) => (
            <Reveal key={name} delay={i * 0.12}>
              <div className="glass-card" style={{ padding: '32px', height: '100%', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <p style={{ fontSize: '1.5rem', lineHeight: 1 }}>&ldquo;</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.97rem', lineHeight: 1.7, flex: 1 }}>{text}</p>
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
                  <p style={{ fontWeight: 700, color: 'var(--text-main)' }}>{name}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-badge)', marginTop: '3px' }}>{level}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════════════ CTA ════════════ */}
      <section style={{ padding: '100px 24px' }}>
        <Reveal>
          <div className="glass-card" style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: 'clamp(40px, 6vw, 70px) clamp(24px, 5vw, 60px)',
            textAlign: 'center',
            border: '1.5px solid var(--border-option-selected)',
            background: 'var(--stream-bg)',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚀</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', marginBottom: '16px' }}>
              Ready to Find Your <span className="gradient-text">Perfect Career</span>?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '36px', lineHeight: 1.7 }}>
              Join thousands of students who have already discovered their ideal career path. It's free, fast, and surprisingly accurate.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Show when="signed-out">
                <SignUpButton mode="modal">
                  <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 36px', borderRadius: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Get Started — It's Free
                  </button>
                </SignUpButton>
                <SignInButton mode="modal">
                  <button className="nav-link" style={{ padding: '16px 32px', borderRadius: '14px', border: '1.5px solid var(--border-color)', fontWeight: 600, background: 'var(--bg-card)', display: 'inline-block', cursor: 'pointer', fontFamily: 'inherit', color: 'inherit' }}>
                    Already have an account
                  </button>
                </SignInButton>
              </Show>
              <Show when="signed-in">
                <Link href="/dashboard">
                  <button className="btn-primary" style={{ fontSize: '1.1rem', padding: '16px 36px', borderRadius: '14px', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Go to Dashboard →
                  </button>
                </Link>
              </Show>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ════════════ FOOTER ════════════ */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '32px 24px', textAlign: 'center', color: 'var(--text-subtle)', fontSize: '0.88rem' }}>
        © {new Date().getFullYear()} CareerPath · Built with ❤️ and Google Gemini AI
      </footer>

    </main>
  );
}
