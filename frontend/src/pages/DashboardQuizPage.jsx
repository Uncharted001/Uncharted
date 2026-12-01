import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import Quiz from '../components/Quiz';
import { useAuth } from '../context/AuthContext';

export default function DashboardQuizPage() {
  const { updateProfile } = useAuth();
  const [savedMatch, setSavedMatch] = useState('');
  const [saveError, setSaveError] = useState('');

  const handleQuizComplete = async (recommendation) => {
    setSaveError('');
    try {
      await updateProfile({ quizResult: recommendation });
      setSavedMatch(recommendation);
    } catch (err) {
      setSaveError(err.message || 'Could not save quiz result.');
    }
  };

  return (
    <DashboardLayout
      title="2-Minute Career Quiz"
      subtitle="Answer 3 quick questions—your result is saved directly to your profile."
    >
      {savedMatch && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-coral-pulse/15 border border-coral-pulse/30">
          <div className="flex items-center gap-2.5 text-deep-indigo dark:text-surface-white">
            <span className="material-symbols-outlined text-coral-pulse">check_circle</span>
            <span className="text-label-md font-semibold">
              Saved "{savedMatch}" to your profile!
            </span>
          </div>
          <Link
            to="/dashboard/roadmap"
            className="sunrise-gradient text-on-primary text-label-md font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Open {savedMatch} Roadmap</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      )}

      {saveError && (
        <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-error-container text-error text-label-md">
          <span className="material-symbols-outlined text-[18px]">error</span>
          <span>{saveError}</span>
        </div>
      )}

      <div className="-mt-10">
        <Quiz onQuizComplete={handleQuizComplete} />
      </div>
    </DashboardLayout>
  );
}
