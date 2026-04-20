'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Result() {
  const [data, setData]               = useState(null);
  const [loading, setLoading]         = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [error, setError]             = useState(null);
  const [expandedRoadmap, setExpandedRoadmap] = useState(null);

  useEffect(() => {
    const fetchAdvice = async () => {
      try {
        const scoresRaw = localStorage.getItem('finalScores');
        const userRaw   = localStorage.getItem('user');
        if (!scoresRaw || !userRaw) {
          setError('Session data missing. Please take the test again.');
          setLoading(false);
          return;
        }

        const scores    = JSON.parse(scoresRaw);
        const user      = JSON.parse(userRaw);
        const responses = JSON.parse(localStorage.getItem('userResponses') || '[]');
        setUserProfile(user);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/result/calculate`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({
              scores,
              responses,
              level:    user?.level    || 'N/A',
              stream:   user?.stream   || 'N/A',
              course:   user?.course   || 'General',
              branch:   user?.branch   || 'N/A',
              semester: user?.semester || 'N/A',
              userId:   user?._id,
            }),
          }
        );

        const result = await res.json();
        if (res.ok) {
          setData(result);
        } else {
          setError(result.message || 'Failed to generate your roadmap.');
        }
      } catch (err) {
        console.error('Advice Fetch Error:', err);
        setError('Network error. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchAdvice();
  }, []);

  /* ---- Loading ---- */
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ width: '50px', height: '50px', margin: '0 auto' }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>AI is calculating your top matches…</p>
        </div>
      </div>
    );
  }

  /* ---- Error ---- */
  if (error || !data) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center', maxWidth: '500px' }}>
          <h2 style={{ color: '#ef4444', marginBottom: '20px' }}>Oops!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
            {error || 'Something went wrong while generating your results.'}
          </p>
          <Link href="/test" className="btn-primary" style={{ display: 'block' }}>Retake Test</Link>
        </div>
      </div>
    );
  }

  /* ---- Result ---- */
  return (
    <div style={{ padding: '120px 20px 60px', maxWidth: '1100px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '50px', animation: 'fadeIn 0.6s ease' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '14px' }}>
          Your <span className="gradient-text">Career Analysis</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Prepared for {userProfile?.name} • {userProfile?.level}
          {userProfile?.stream   ? ` (${userProfile.stream})`   : ''}
          {userProfile?.branch   ? ` (${userProfile.branch})`   : ''}
          {userProfile?.semester ? ` • ${userProfile.semester}` : ''}
        </p>
      </div>

      {/* Recommended Stream (10th grade) */}
      {data.recommendedStream && (
        <div className="glass-card" style={{
          padding: '36px',
          marginBottom: '48px',
          border: `2px solid var(--stream-border)`,
          background: 'var(--stream-bg)',
          animation: 'fadeIn 0.8s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '18px' }}>
            <div style={{ fontSize: '3rem' }}>🎓</div>
            <div>
              <h2 style={{ fontSize: '1rem', color: 'var(--text-badge)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Recommended Stream for 11th/12th
              </h2>
              <h1 style={{ fontSize: '2.4rem', margin: '4px 0' }} className="gradient-text">
                {data.recommendedStream}
              </h1>
            </div>
          </div>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1.05rem',
            lineHeight: '1.7',
            borderLeft: `4px solid var(--roadmap-border-left)`,
            paddingLeft: '20px',
          }}>
            {data.streamReasoning}
          </p>
        </div>
      )}

      {/* Top Matches */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
        {data.topMatches?.map((match, i) => (
          <div key={i} className="glass-card" style={{ padding: '38px', border: `1px solid var(--border-card)` }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', gap: '20px', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ fontSize: '2rem', marginBottom: '8px' }}>{match.title}</h3>
                <p style={{ color: 'var(--text-badge)', fontWeight: 700, fontSize: '1.05rem' }}>
                  {match.matchPercentage}% Match
                </p>
              </div>
              <div style={{
                padding: '18px 22px',
                background: 'var(--bg-step)',
                borderRadius: '14px',
                maxWidth: '380px',
                border: '1px solid var(--border-color)',
              }}>
                <h4 style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Why this fit?
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{match.reason}</p>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '28px', lineHeight: '1.7' }}>
              {match.description}
            </p>

            <button
              onClick={() => setExpandedRoadmap(expandedRoadmap === i ? null : i)}
              className="btn-primary"
              style={{
                background: expandedRoadmap === i ? 'transparent' : 'var(--primary)',
                border: expandedRoadmap === i ? '1.5px solid var(--primary)' : 'none',
                color: expandedRoadmap === i ? 'var(--primary)' : 'white',
                marginBottom: expandedRoadmap === i ? '28px' : 0,
              }}
            >
              {expandedRoadmap === i ? 'Close Roadmap ✕' : `View Roadmap for ${match.title} →`}
            </button>

            {expandedRoadmap === i && (
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '28px', marginTop: '4px' }}>
                <h4 style={{ marginBottom: '22px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                  🎯 Step-by-Step Path
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '18px' }}>
                  {match.roadmap?.map((step, si) => (
                    <div key={si} style={{
                      padding: '20px',
                      background: 'var(--bg-step)',
                      borderRadius: '14px',
                      border: '1px solid var(--border-color)',
                    }}>
                      <div style={{ color: 'var(--text-badge)', fontWeight: 800, fontSize: '0.78rem', marginBottom: '10px', letterSpacing: '0.05em' }}>
                        PHASE {si + 1}
                      </div>
                      <div style={{ color: 'var(--text-main)', fontWeight: 600, marginBottom: '8px' }}>{step.step}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.5' }}>{step.action}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer actions */}
      <div style={{ marginTop: '50px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link href="/dashboard" className="btn-primary" style={{ background: 'transparent', border: '1.5px solid var(--primary)', color: 'var(--primary)' }}>
          Dashboard
        </Link>
        <Link href="/test" className="btn-primary">Retake Assessment</Link>
      </div>
    </div>
  );
}
