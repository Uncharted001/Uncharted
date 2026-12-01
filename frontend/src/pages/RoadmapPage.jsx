import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { CAREERS, findCareerByTitle } from '../data/careers';

export default function RoadmapPage() {
  const { user, updateProfile } = useAuth();
  const activeCareer = findCareerByTitle(user?.profile?.quizResult);
  const storageKey = `uncharted_roadmap_${user?.id || 'guest'}`;

  const [completed, setCompleted] = useState({});
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      setCompleted(saved && typeof saved === 'object' ? saved : {});
    } catch {
      setCompleted({});
    }
  }, [storageKey]);

  const toggleStep = (stepId) => {
    const next = { ...completed, [stepId]: !completed[stepId] };
    setCompleted(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const handleCareerSwitch = async (e) => {
    setSwitching(true);
    try {
      await updateProfile({ quizResult: e.target.value });
    } finally {
      setSwitching(false);
    }
  };

  const doneCount = activeCareer.roadmap.filter((s) => completed[s.id]).length;
  const totalCount = activeCareer.roadmap.length;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <DashboardLayout
      title="My Career Roadmap"
      subtitle={`Step-by-step milestones to launch your ${activeCareer.title} journey.`}
    >
      {/* Header Banner */}
      <div className="bg-deep-indigo dark:bg-black/40 text-surface-white rounded-[24px] p-6 sm:p-8 mb-8 border border-white/10 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl sunrise-gradient flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined text-[28px]">{activeCareer.icon}</span>
            </div>
            <div>
              <span className="text-label-sm text-amber-glow font-semibold">
                {activeCareer.category} Path • {activeCareer.salary}
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-white mt-0.5">
                {activeCareer.title}
              </h2>
              <p className="text-body-md text-surface-white/75 mt-1 max-w-xl">
                {activeCareer.summary}
              </p>
            </div>
          </div>

          {/* Switch Active Path */}
          <div className="flex flex-col gap-1.5 min-w-[230px]">
            <label
              htmlFor="roadmap-career-select"
              className="text-label-sm text-surface-white/70 font-medium"
            >
              Active Career Path
            </label>
            <select
              id="roadmap-career-select"
              value={activeCareer.title}
              onChange={handleCareerSwitch}
              disabled={switching}
              className="rounded-xl bg-white/10 border border-white/20 text-white px-4 py-2.5 text-label-md focus:outline-none focus:ring-2 focus:ring-coral-pulse"
            >
              {CAREERS.map((c) => (
                <option key={c.id} value={c.title} className="text-deep-indigo">
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-6 border-t border-white/15">
          <div className="flex items-center justify-between text-label-md mb-2">
            <span className="text-surface-white/80">
              Overall Milestone Progress ({doneCount} of {totalCount} completed)
            </span>
            <span className="font-bold text-amber-glow">{pct}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full sunrise-gradient transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Steps */}
      <div className="flex flex-col gap-4">
        {activeCareer.roadmap.map((step, index) => {
          const isDone = Boolean(completed[step.id]);
          return (
            <div
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`cursor-pointer bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border transition-all duration-200 flex items-start gap-4 ${
                isDone
                  ? 'border-coral-pulse/50 bg-primary-fixed/15 dark:bg-coral-pulse/10'
                  : 'border-surface-variant/50 dark:border-white/10 hover:border-coral-pulse/40 hover:shadow-md'
              }`}
            >
              <button
                type="button"
                aria-label={`Mark ${step.title} complete`}
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                  isDone
                    ? 'sunrise-gradient text-white shadow-sm'
                    : 'bg-surface-container dark:bg-white/10 text-on-surface-variant dark:text-surface-white/40'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {isDone ? 'check' : 'radio_button_unchecked'}
                </span>
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container dark:bg-white/10 text-label-sm font-semibold text-coral-pulse">
                    Step {index + 1} • {step.phase}
                  </span>
                  {isDone && (
                    <span className="text-label-sm font-semibold text-primary dark:text-amber-glow">
                      Completed ✓
                    </span>
                  )}
                </div>
                <h3
                  className={`font-title-md text-title-md font-bold ${
                    isDone
                      ? 'line-through text-on-surface-variant dark:text-surface-white/50'
                      : 'text-deep-indigo dark:text-surface-white'
                  }`}
                >
                  {step.title}
                </h3>
                <p className="text-body-md text-on-surface-variant dark:text-surface-variant/80 mt-1">
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          to="/dashboard/explore"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface-white dark:bg-white/10 border border-surface-variant/60 dark:border-white/15 font-label-md text-label-md text-deep-indigo dark:text-surface-white hover:border-coral-pulse transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">explore</span>
          <span>Compare Other Careers</span>
        </Link>
      </div>
    </DashboardLayout>
  );
}
