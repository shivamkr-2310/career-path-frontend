'use client';

export default function ProgressBar({ current, total }) {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100);

  return (
    <div style={{ width: '100%', marginBottom: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Progress:{' '}
          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{Math.round(percentage)}%</span>
        </span>
        <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
          Question {current} of {total}
        </span>
      </div>
      <div style={{
        width: '100%',
        height: '8px',
        background: 'var(--spinner-track)',
        borderRadius: '999px',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: 'linear-gradient(90deg, var(--primary), var(--accent))',
          borderRadius: '999px',
          transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }} />
      </div>
    </div>
  );
}
