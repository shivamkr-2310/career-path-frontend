'use client';

export default function QuestionStep({ question, index, total, onNext, onPrev, selectedAnswer, onSelect }) {
  if (!question) return null;

  return (
    <div
      className="glass-card"
      style={{ padding: '40px', width: '100%', maxWidth: '700px', animation: 'slideIn 0.4s ease-out' }}
    >
      {/* Header badge */}
      <div style={{ marginBottom: '22px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{
          padding: '5px 12px',
          background: 'var(--bg-badge)',
          color: 'var(--text-badge)',
          borderRadius: '8px',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}>
          QUESTION {index + 1} OF {total}
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontWeight: 500 }}>
          {question.category || 'General'}
        </span>
      </div>

      {/* Question text */}
      <h3 style={{ fontSize: '1.55rem', marginBottom: '32px', lineHeight: '1.45', fontWeight: 600 }}>
        {question.questionText}
      </h3>

      {/* Options */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px', marginBottom: '38px' }}>
        {question.options.map((opt, i) => {
          const isSelected = selectedAnswer === i;
          return (
            <button
              key={i}
              onClick={() => onSelect(i, opt.score)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px 22px',
                textAlign: 'left',
                background: isSelected ? 'var(--bg-option-selected)' : 'transparent',
                border: `1.5px solid ${isSelected ? 'var(--border-option-selected)' : 'var(--border-option)'}`,
                borderRadius: '14px',
                color: isSelected ? 'var(--primary)' : 'var(--text-main)',
                fontSize: '1rem',
                fontFamily: 'inherit',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                transform: isSelected ? 'scale(1.015)' : 'scale(1)',
                boxShadow: isSelected ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
              }}
              onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--bg-option-hover)'; }}
              onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = 'transparent'; }}
            >
              {/* Radio circle */}
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--text-subtle)'}`,
                marginRight: '14px',
                flexShrink: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: isSelected ? 'var(--primary)' : 'transparent',
                transition: 'all 0.2s ease',
              }}>
                {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />}
              </div>
              {opt.text}
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={onPrev}
          disabled={index === 0}
          style={{
            padding: '10px 22px',
            background: 'transparent',
            color: index === 0 ? 'var(--text-subtle)' : 'var(--text-muted)',
            border: 'none',
            cursor: index === 0 ? 'not-allowed' : 'pointer',
            fontWeight: 600,
            fontFamily: 'inherit',
            fontSize: '0.95rem',
            transition: 'color 0.2s',
          }}
        >
          ← Previous
        </button>

        <button
          onClick={onNext}
          disabled={selectedAnswer === null}
          className="btn-primary"
          style={{
            padding: '13px 32px',
            minWidth: '150px',
            opacity: selectedAnswer === null ? 0.45 : 1,
            cursor: selectedAnswer === null ? 'not-allowed' : 'pointer',
          }}
        >
          {index === total - 1 ? 'Finish Test ✓' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
}
