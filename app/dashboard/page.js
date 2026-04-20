'use client';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';

function DashboardContent() {
  const [userName, setUserName]         = useState('Alex');
  const [userLevel, setUserLevel]       = useState('');
  const [userStream, setUserStream]     = useState('');
  const [userBranch, setUserBranch]     = useState('');
  const [userCourse, setUserCourse]     = useState('');
  const [userSemester, setUserSemester] = useState('');
  const [showModal, setShowModal]       = useState(false);
  const [tempLevel, setTempLevel]       = useState('');
  const [tempCourse, setTempCourse]     = useState('');
  const [tempBranch, setTempBranch]     = useState('');
  const [tempStream, setTempStream]     = useState('');
  const [tempSemester, setTempSemester] = useState('');
  const [userId, setUserId]             = useState(null);
  const [assessmentHistory, setAssessmentHistory] = useState([]);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { user: clerkUser, isLoaded } = useUser();

  useEffect(() => {
    if (isLoaded && clerkUser) {
      setUserId(clerkUser.id);
      setUserName(clerkUser.firstName || clerkUser.fullName || 'User');
      
      // Sync Clerk user with backend
      const syncUser = async () => {
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/sync-clerk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              clerkId: clerkUser.id,
              name: clerkUser.firstName || clerkUser.fullName || '',
              email: clerkUser.primaryEmailAddress?.emailAddress || '',
            }),
          });
          if (res.ok) {
            fetchHistory(clerkUser.id);
          }
        } catch (err) { console.error('Failed to sync user:', err); }
      };
      
      syncUser();
    }

    const user = JSON.parse(localStorage.getItem('user')) || {};
    const level    = user.level    || '';
    const stream   = user.stream   || '';
    const course   = user.course   || '';
    const branch   = user.branch   || '';
    const semester = user.semester || '';
    setUserLevel(level); setUserStream(stream); setUserCourse(course);
    setUserBranch(branch); setUserSemester(semester);
    setTempLevel(level); setTempStream(stream); setTempCourse(course);
    setTempBranch(branch); setTempSemester(semester);
    
    // Only show modal if we are loaded and missing data
    if (isLoaded) {
      const needsCompletion = !level || !course || (!semester && level !== "10th Standard" && level !== "12th Standard");
      if (needsCompletion || searchParams.get('complete') === 'true') setShowModal(true);
    }
  }, [searchParams, isLoaded, clerkUser]);

  const fetchHistory = async (id) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/result/${id}`);
      if (res.ok) setAssessmentHistory(await res.json() || []);
    } catch (err) { console.error('Failed to fetch history:', err); }
  };

  const handleUpdateProfile = async () => {
    const finalSemester = (tempLevel === "10th Standard" || tempLevel === "12th Standard") ? "Current" : tempSemester;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, level: tempLevel, stream: tempStream, course: tempCourse, branch: tempBranch, semester: finalSemester }),
      });
      if (res.ok) {
        setUserLevel(tempLevel); setUserStream(tempStream); setUserCourse(tempCourse);
        setUserBranch(tempBranch); setUserSemester(finalSemester);
        const user = JSON.parse(localStorage.getItem('user')) || {};
        localStorage.setItem('user', JSON.stringify({ ...user, level: tempLevel, stream: tempStream, course: tempCourse, branch: tempBranch, semester: finalSemester }));
        setShowModal(false);
        alert('Profile updated successfully!');
      }
    } catch { alert('Failed to update profile'); }
  };

  const courseOptions    = ["10th Standard","12th Standard","BA (Bachelor of Arts)","B.Com (Bachelor of Commerce)","B.Tech","Diploma","Others"];
  const branchOptions    = ["Computer Science","Mechanical","Electrical","Electronics","Civil","Information Technology"];
  const streamOptions    = ["Science","Commerce","Humanities"];
  const allSemOptions    = ["1st Year / 1st Sem","1st Year / 2nd Sem","2nd Year / 3rd Sem","2nd Year / 4th Sem","3rd Year / 5th Sem","3rd Year / 6th Sem","4th Year / 7th Sem","4th Year / 8th Sem"];
  const semesterOptions  = tempLevel === "B.Tech" ? allSemOptions : allSemOptions.slice(0, 6);

  const isSchool   = tempLevel === "10th Standard" || tempLevel === "12th Standard";
  const showBranch = tempLevel === "B.Tech" || tempLevel === "Diploma";
  const showStream = tempLevel === "12th Standard";

  /* ---- Shared select style (uses CSS variables) ---- */
  const selectStyle = { width: '100%', padding: '12px 14px', background: 'var(--bg-input)', border: '1px solid var(--border-input)', borderRadius: '10px', color: 'var(--text-main)', fontFamily: 'inherit', fontSize: '0.95rem', outline: 'none', cursor: 'pointer' };

  return (
    <div style={{ padding: '120px 20px 60px', maxWidth: '1200px', margin: '0 auto' }}>

      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem' }}>Welcome back, <span className="gradient-text">{userName}</span></h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
            {userLevel ? (
              <>
                {userBranch ? `${userLevel} in ${userBranch}` : (userStream ? `${userLevel} — ${userStream}` : userLevel)}
                {userSemester && userSemester !== "Current" ? ` • ${userSemester}` : ''}
              </>
            ) : 'Incomplete Profile'}
          </p>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.88rem', marginTop: '4px' }}>
            Here's an overview of your career progress.
          </p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '28px' }}>

        {/* Left column */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* Start Assessment */}
          <div className="glass-card" style={{ padding: '32px', border: '1px solid var(--border-option-selected)' }}>
            <h2 style={{ marginBottom: '22px', fontSize: '1.5rem' }}>🚀 Start New Assessment</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', marginBottom: '20px' }}>
              <div>
                <label className="form-label">Select Level</label>
                <select value={tempLevel} onChange={e => { const v = e.target.value; setTempLevel(v); setTempCourse(v); if (v === "10th Standard" || v === "12th Standard") setTempBranch(''); else setTempStream(''); }} style={selectStyle}>
                  <option value="">Select Level</option>
                  {courseOptions.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              {showStream && (
                <div>
                  <label className="form-label">Select Stream</label>
                  <select value={tempStream} onChange={e => setTempStream(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {streamOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              {showBranch && (
                <div>
                  <label className="form-label">Select Branch</label>
                  <select value={tempBranch} onChange={e => setTempBranch(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {branchOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              {!isSchool && tempCourse && (
                <div>
                  <label className="form-label">Semester / Year</label>
                  <select value={tempSemester} onChange={e => setTempSemester(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {semesterOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                if (!tempLevel) { alert('Please select a level first!'); return; }
                const finalSemester = isSchool ? "Current" : tempSemester;
                const user = JSON.parse(localStorage.getItem('user')) || {};
                localStorage.setItem('user', JSON.stringify({ ...user, level: tempLevel, stream: tempStream, course: tempCourse, branch: tempBranch, semester: finalSemester }));
                router.push('/test');
              }}
              className="btn-primary"
              style={{ width: '100%', padding: '15px', fontWeight: 700, fontSize: '1.05rem' }}
            >
              Start Assessment →
            </button>
          </div>

          {/* History */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '22px' }}>Assessment History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {assessmentHistory.length === 0 ? (
                <p style={{ color: 'var(--text-subtle)', textAlign: 'center', padding: '20px' }}>
                  No assessments taken yet.
                </p>
              ) : (
                assessmentHistory.map((item, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '18px 20px',
                    background: 'var(--bg-step)',
                    borderRadius: '14px',
                    border: '1px solid var(--border-color)',
                  }}>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginBottom: '4px' }}>
                        {new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                      <h4 style={{ fontSize: '1.05rem' }}>{item.topMatches?.[0]?.title || 'Assessment'}</h4>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: 'var(--text-badge)', fontWeight: 700 }}>{item.topMatches?.[0]?.matchPercentage}% Match</p>
                      <Link href="/result" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>View Details →</Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Right sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div className="glass-card" style={{ padding: '28px', background: 'var(--stream-bg)', border: '1px solid var(--border-option-selected)' }}>
            <h3 style={{ marginBottom: '12px' }}>Next Steps</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.6' }}>
              Complete your skill profile to get more accurate roadmaps.
            </p>
            <button onClick={() => setShowModal(true)} className="btn-primary" style={{ width: '100%', padding: '10px' }}>
              Complete Profile
            </button>
          </div>

          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 style={{ marginBottom: '16px' }}>Recommended Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['Python', 'React', 'TypeScript', 'SQL', 'AWS'].map(skill => (
                <span key={skill} style={{
                  padding: '6px 14px',
                  background: 'var(--bg-badge)',
                  borderRadius: '999px',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--text-badge)',
                  border: '1px solid var(--border-color)',
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Profile Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
          <div className="glass-card" style={{ padding: '44px', width: '100%', maxWidth: '550px', animation: 'scaleUp 0.3s ease' }}>
            <h2 style={{ marginBottom: '8px' }}>Complete Your Profile</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '0.9rem' }}>
              Please provide your current educational status.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label className="form-label">Select Level</label>
                <select value={tempLevel} onChange={e => { const v = e.target.value; setTempLevel(v); setTempCourse(v); if (v === "10th Standard" || v === "12th Standard") setTempBranch(''); else setTempStream(''); }} style={selectStyle}>
                  <option value="">Select Option</option>
                  {courseOptions.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              {!isSchool && (
                <div>
                  <label className="form-label">Course Name</label>
                  <input type="text" value={tempCourse} onChange={e => setTempCourse(e.target.value)} placeholder="e.g. B.Tech, BA, B.Com" className="input-field" />
                </div>
              )}
              {showStream && (
                <div>
                  <label className="form-label">Select Stream</label>
                  <select value={tempStream} onChange={e => setTempStream(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {streamOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              {showBranch && (
                <div>
                  <label className="form-label">Branch / Subject</label>
                  <select value={tempBranch} onChange={e => setTempBranch(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {branchOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              {!isSchool && (
                <div>
                  <label className="form-label">Semester / Year</label>
                  <select value={tempSemester} onChange={e => setTempSemester(e.target.value)} style={selectStyle}>
                    <option value="">Select Option</option>
                    {semesterOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              )}
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button onClick={handleUpdateProfile} className="btn-primary" style={{ flex: 1, padding: '13px' }}>Save Details</button>
                <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '13px', background: 'transparent', border: '1.5px solid var(--border-color)', borderRadius: '12px', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, transition: 'border-color 0.2s' }}>
                  Skip
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div style={{ padding: '120px 20px', textAlign: 'center' }}>Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
