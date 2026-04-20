'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import SelectionStep from '@/components/test/SelectionStep';
import ProgressBar from '@/components/test/ProgressBar';
import QuestionStep from '@/components/test/QuestionStep';
import ResultCard from '@/components/test/ResultCard';

export default function CareerTest() {
  const [step, setStep] = useState('checking');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userProfile, setUserProfile] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [finalResult, setFinalResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { user: clerkUser } = useUser();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = JSON.parse(localStorage.getItem('user'));
      if (savedUser && savedUser.level && (savedUser.course || savedUser.stream)) {
        startTest(savedUser);
      } else {
        setStep('selection');
      }
    }
  }, []);

  const startTest = async (profile) => {
    setUserProfile(profile);
    setStep('loading');
    setError(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/test/generate-questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (res.ok && data.questions) {
        setQuestions(data.questions);
        setStep('test');
      } else {
        throw new Error(data.message || 'Failed to generate questions');
      }
    } catch (err) {
      setError(err.message);
      setStep('selection');
    }
  };

  const handleSelectAnswer = (optionIndex) => {
    setSelectedAnswers({ ...selectedAnswers, [currentIndex]: optionIndex });
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      submitTest();
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const submitTest = async () => {
    setStep('loading');
    const finalScores = {};
    const detailedResponses = [];

    questions.forEach((q, qIdx) => {
      const optIdx = selectedAnswers[qIdx];
      const selectedOption = q.options[optIdx];
      const score = selectedOption.score;
      Object.keys(score).forEach(cat => { finalScores[cat] = (finalScores[cat] || 0) + score[cat]; });
      detailedResponses.push({ question: q.questionText, answer: selectedOption.text });
    });

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/result/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({ scores: finalScores, responses: detailedResponses, ...userProfile, userId: clerkUser?.id }),
      });
      const result = await res.json();
      if (res.ok) {
        localStorage.setItem('finalScores', JSON.stringify(finalScores));
        localStorage.setItem('userResponses', JSON.stringify(detailedResponses));
        router.push('/result');
      } else {
        throw new Error(result.message || 'Calculation failed');
      }
    } catch (err) {
      setError('Failed to calculate result. Please try again.');
      setStep('test');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '100px 20px 40px' }}>

      {step === 'selection' && <SelectionStep onStart={startTest} />}

      {step === 'loading' && (
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" style={{ width: '56px', height: '56px', margin: '0 auto' }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '24px', fontSize: '1.1rem' }}>
            {finalResult ? 'Analyzing your answers…' : 'AI is designing your assessment…'}
          </p>
        </div>
      )}

      {error && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px',
          background: '#ef4444', color: 'white',
          padding: '14px 24px', borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
          zIndex: 1000, animation: 'slideUp 0.3s ease',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          {error}
          <button onClick={() => setError(null)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 700, fontSize: '1rem' }}>✕</button>
        </div>
      )}

      {step === 'test' && (
        <div style={{ width: '100%', maxWidth: '700px' }}>
          <ProgressBar current={currentIndex + 1} total={questions.length} />
          <QuestionStep
            question={questions[currentIndex]}
            index={currentIndex}
            total={questions.length}
            selectedAnswer={selectedAnswers[currentIndex] ?? null}
            onSelect={handleSelectAnswer}
            onNext={nextQuestion}
            onPrev={prevQuestion}
          />
        </div>
      )}

      {step === 'result' && <ResultCard result={finalResult} />}
    </div>
  );
}
