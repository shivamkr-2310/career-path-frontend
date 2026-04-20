'use client';
import { useState } from 'react';

export default function SelectionStep({ onStart }) {
  const [level, setLevel]       = useState('');
  const [stream, setStream]     = useState('');
  const [course, setCourse]     = useState('');
  const [branch, setBranch]     = useState('');
  const [semester, setSemester] = useState('');

  const levels    = ["10th Standard", "12th Standard", "Graduation", "Diploma"];
  const streams   = ["Science", "Commerce", "Arts"];
  const courses   = ["BA (Bachelor of Arts)", "B.Com (Bachelor of Commerce)", "B.Tech", "B.Sc"];
  const branches  = ["Computer Science", "Mechanical", "Electrical", "Electronics", "Civil", "General"];
  const semesters = ["1st Year", "2nd Year", "3rd Year", "4th Year", "1st Sem", "2nd Sem", "3rd Sem", "4th Sem", "5th Sem", "6th Sem", "7th Sem", "8th Sem"];

  const handleStart = () => {
    if (!level) return;
    onStart({
      level,
      stream,
      course: (level === "Graduation" || level === "Diploma") ? course : level,
      branch: branch || 'General',
      semester: semester || '1st Year'
    });
  };

  const isFormValid = () => {
    if (!level) return false;
    if (level === "12th Standard" && !stream) return false;
    if ((level === "Graduation" || level === "Diploma") && (!course || !branch || !semester)) return false;
    return true;
  };

  return (
    <div className="glass-card" style={{ padding: '40px', width: '100%', maxWidth: '600px', animation: 'fadeIn 0.5s ease' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '10px', textAlign: 'center' }}>
        🎯 Setup Your <span className="gradient-text">Profile</span>
      </h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '35px' }}>
        Let&apos;s tailor the assessment to your current education level.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Level */}
        <div>
          <label className="form-label">Current Level</label>
          <select
            className="select-field"
            value={level}
            onChange={e => { setLevel(e.target.value); setStream(''); setCourse(''); setBranch(''); }}
          >
            <option value="">Select your level</option>
            {levels.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        {/* Stream (12th only) */}
        {level === "12th Standard" && (
          <div style={{ animation: 'slideDown 0.3s ease' }}>
            <label className="form-label">Select Stream</label>
            <select className="select-field" value={stream} onChange={e => setStream(e.target.value)}>
              <option value="">Select stream</option>
              {streams.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )}

        {/* Graduation / Diploma */}
        {(level === "Graduation" || level === "Diploma") && (
          <>
            <div style={{ animation: 'slideDown 0.3s ease' }}>
              <label className="form-label">Select Course</label>
              <select className="select-field" value={course} onChange={e => setCourse(e.target.value)}>
                <option value="">Select course</option>
                {level === "Diploma" ? (
                  <>
                    <option value="Diploma in Engineering">Diploma in Engineering</option>
                    <option value="Diploma in Arts">Diploma in Arts</option>
                    <option value="Diploma in Commerce">Diploma in Commerce</option>
                  </>
                ) : (
                  courses.map(c => <option key={c} value={c}>{c}</option>)
                )}
              </select>
            </div>

            <div style={{ animation: 'slideDown 0.3s ease' }}>
              <label className="form-label">Select Branch / Specialization</label>
              <select className="select-field" value={branch} onChange={e => setBranch(e.target.value)}>
                <option value="">Select branch</option>
                {branches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            <div style={{ animation: 'slideDown 0.3s ease' }}>
              <label className="form-label">Select Year / Semester</label>
              <select className="select-field" value={semester} onChange={e => setSemester(e.target.value)}>
                <option value="">Select year/semester</option>
                {semesters.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </>
        )}

        <button
          onClick={handleStart}
          disabled={!isFormValid()}
          className="btn-primary"
          style={{
            marginTop: '20px',
            padding: '16px',
            fontSize: '1.1rem',
            opacity: isFormValid() ? 1 : 0.45,
            cursor: isFormValid() ? 'pointer' : 'not-allowed',
            width: '100%',
          }}
        >
          Start Assessment →
        </button>
      </div>
    </div>
  );
}
