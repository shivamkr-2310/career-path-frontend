'use client';
import Link from 'next/link';

export default function ResultCard({ result }) {
  if (!result) return null;

  const topMatch = result.topMatches?.[0];

  return (
    <div className="glass-card" style={{ padding: '50px', width: '100%', maxWidth: '650px', textAlign: 'center', animation: 'scaleUp 0.5s ease' }}>
      <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎯</div>

      <h2 style={{ fontSize: '1rem', color: 'var(--text-badge)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '10px' }}>
        Recommended Career
      </h2>

      <h1 style={{ fontSize: '2.4rem', marginBottom: '25px' }} className="gradient-text">
        {topMatch?.title}
      </h1>

      {result.recommendedStream && (
        <div style={{
          marginBottom: '28px',
          padding: '16px',
          borderRadius: '14px',
          background: 'var(--bg-badge)',
          border: '1px solid var(--border-option-selected)',
        }}>
          <p style={{ color: 'var(--text-badge)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.78rem', marginBottom: '6px' }}>
            Recommended Stream
          </p>
          <h2 style={{ fontSize: '1.5rem' }}>{result.recommendedStream}</h2>
        </div>
      )}

      <div style={{
        padding: '24px',
        background: 'var(--bg-step)',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        marginBottom: '38px',
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: '1.7' }}>
          {topMatch?.description}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <button
          onClick={() => window.location.reload()}
          className="btn-primary"
          style={{ background: 'transparent', border: '1.5px solid var(--primary)', color: 'var(--primary)' }}
        >
          Retake Test
        </button>
        <Link href="/dashboard" className="btn-primary">Back to Dashboard</Link>
      </div>
    </div>
  );
}
