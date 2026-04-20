'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';
import { Show, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';

/* ── Inline SVG compass/career icon ── */
const CareerIcon = () => (
  <svg
    width="28" height="28" viewBox="0 0 28 28"
    fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', flexShrink: 0 }}
  >
    {/* Outer ring */}
    <circle cx="14" cy="14" r="12.5" stroke="url(#ng)" strokeWidth="1.8" />
    {/* Compass needle – north/up filled, south/down muted */}
    <path d="M14 4.5 L16.4 13.2 L14 11.8 L11.6 13.2 Z" fill="url(#ng)" />
    <path d="M14 23.5 L11.6 14.8 L14 16.2 L16.4 14.8 Z" fill="currentColor" opacity="0.25" />
    {/* Center dot */}
    <circle cx="14" cy="14" r="2.2" fill="url(#ng)" />
    {/* Cardinal tick marks */}
    <line x1="14" y1="2" x2="14" y2="4"   stroke="url(#ng)" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="14" y1="24" x2="14" y2="26" stroke="url(#ng)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <line x1="2"  y1="14" x2="4"  y2="14" stroke="url(#ng)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <line x1="24" y1="14" x2="26" y2="14" stroke="url(#ng)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    <defs>
      <linearGradient id="ng" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--primary)" />
        <stop offset="1" stopColor="var(--accent)" />
      </linearGradient>
    </defs>
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '0.75rem 2rem',
      background: scrolled ? 'var(--nav-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--nav-border)' : '1px solid transparent',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
    }}>

      {/* ── Logo ── */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div style={{
          animation: 'spinSlow 14s linear infinite',
          display: 'flex',
          alignItems: 'center',
        }}>
          <CareerIcon />
        </div>
        <span style={{
          fontSize: '1.45rem',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          CareerPath
        </span>
      </Link>

      {/* ── Right side ── */}
      <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>

        {/* Theme Toggle */}
        <button
          onClick={toggle}
          className="theme-toggle"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <span style={{ fontSize: '1rem' }}>{theme === 'dark' ? '☀️' : '🌙'}</span>
          <span style={{ fontSize: '0.78rem' }}>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        <Show when="signed-in">
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
            <Link href="/dashboard" className="nav-link">Dashboard</Link>
            <Link href="/test" className="nav-link">Take Test</Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </Show>

        <Show when="signed-out">
          <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
            <SignInButton mode="modal">
              <button className="nav-link" style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.95rem' }}>Login</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem', cursor: 'pointer', border: 'none', fontFamily: 'inherit' }}>
                Get Started
              </button>
            </SignUpButton>
          </div>
        </Show>
      </div>

    </nav>
  );
};

export default Navbar;
