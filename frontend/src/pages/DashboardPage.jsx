import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { CAREERS, findCareerByTitle } from '../data/careers';

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Explorer';
  const quizResult = user?.profile?.quizResult || '';
  const activeCareer = findCareerByTitle(quizResult);

  // Read saved careers & roadmap progress from localStorage for this user
  const { savedCount, completedSteps, totalSteps } = useMemo(() => {
    const userKey = user?.id || 'guest';
    let saved = [];
    let progress = {};
    try {
      saved = JSON.parse(localStorage.getItem(`uncharted_saved_${userKey}`) || '[]');
      progress = JSON.parse(localStorage.getItem(`uncharted_roadmap_${userKey}`) || '{}');
    } catch {
      saved = [];
      progress = {};
    }
    const doneCount = activeCareer.roadmap.filter((step) => progress[step.id]).length;
    return {
      savedCount: saved.length,
      completedSteps: doneCount,
      totalSteps: activeCareer.roadmap.length,
    };
  }, [user?.id, activeCareer]);

  const progressPct = totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const profileComplete = Boolean(user?.profile?.board && user?.profile?.grade);

  const nudges = [
    !quizResult
      ? {
          icon: 'quiz',
          title: 'Take your 2-minute career quiz',
          desc: 'Unlock a personalized AI career match and custom learning roadmap.',
          actionLabel: 'Start Quiz',
          to: '/dashboard/quiz',
          accent: 'text-coral-pulse bg-coral-pulse/15',
        }
      : {
          icon: 'route',
          title: `Continue your ${activeCareer.title} roadmap`,
          desc: `${completedSteps} of ${totalSteps} milestones completed. Keep building momentum!`,
          actionLabel: 'Open Roadmap',
          to: '/dashboard/roadmap',
          accent: 'text-coral-pulse bg-coral-pulse/15',
        },
    !profileComplete
      ? {
          icon: 'school',
          title: 'Add your Board & Class details',
          desc: 'Tell us your academic background so degree suggestions stay relevant.',
          actionLabel: 'Update Profile',
          to: '/dashboard/profile',
          accent: 'text-amber-glow bg-amber-glow/15',
        }
      : {
          icon: 'verified',
          title: `Profile set: ${user.profile.grade} (${user.profile.board})`,
          desc: 'Your degree and career matches are tailored to your academic stage.',
          actionLabel: 'Edit Profile',
          to: '/dashboard/profile',
          accent: 'text-tertiary bg-tertiary-fixed dark:bg-tertiary/20 dark:text-tertiary-fixed',
        },
    {
      icon: 'explore',
      title: 'Compare Safe & Unconventional paths',
      desc: `Browse ${CAREERS.length} curated careers with salary bands and degree options.`,
      actionLabel: 'Explore All',
      to: '/dashboard/explore',
      accent: 'text-secondary bg-secondary-fixed dark:bg-secondary/20 dark:text-secondary-fixed',
    },
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${firstName} 👋`}
      subtitle="Your AI career co-pilot, roadmap, and next milestones in one place."
    >
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 font-semibold">
              Active Career Match
            </span>
            <span className="w-10 h-10 rounded-xl bg-coral-pulse/15 text-coral-pulse flex items-center justify-center">
              <span className="material-symbols-outlined">{activeCareer.icon}</span>
            </span>
          </div>
          <p className="font-headline-lg text-title-md font-bold text-deep-indigo dark:text-surface-white truncate">
            {quizResult || 'Not set yet'}
          </p>
          <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60 mt-1">
            {quizResult ? `${activeCareer.match} AI fit` : 'Take the 2-min quiz'}
          </p>
        </div>

        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 font-semibold">
              Roadmap Progress
            </span>
            <span className="w-10 h-10 rounded-xl bg-secondary-fixed dark:bg-secondary/20 text-secondary dark:text-secondary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined">route</span>
            </span>
          </div>
          <p className="font-headline-lg text-title-md font-bold text-deep-indigo dark:text-surface-white">
            {progressPct}%
          </p>
          <div className="w-full h-2 rounded-full bg-surface-container-high dark:bg-white/10 mt-2 overflow-hidden">
            <div
              className="h-full sunrise-gradient transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 font-semibold">
              Saved Careers
            </span>
            <span className="w-10 h-10 rounded-xl bg-tertiary-fixed dark:bg-tertiary/20 text-tertiary dark:text-tertiary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined">bookmark</span>
            </span>
          </div>
          <p className="font-headline-lg text-title-md font-bold text-deep-indigo dark:text-surface-white">
            {savedCount}
          </p>
          <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60 mt-1">
            Shortlisted to compare
          </p>
        </div>

        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 font-semibold">
              Academic Stage
            </span>
            <span className="w-10 h-10 rounded-xl bg-primary-fixed dark:bg-primary/20 text-primary dark:text-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined">school</span>
            </span>
          </div>
          <p className="font-headline-lg text-title-md font-bold text-deep-indigo dark:text-surface-white truncate">
            {user?.profile?.grade || 'Set Grade'}
          </p>
          <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60 mt-1 truncate">
            {user?.profile?.board || 'Board not added'}
          </p>
        </div>
      </div>

      {/* Main Two-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Featured Career Match Card (2 cols) */}
        <div className="lg:col-span-2 bg-deep-indigo dark:bg-black/40 text-surface-white rounded-[24px] p-8 relative overflow-hidden border border-white/10 shadow-xl">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-coral-pulse/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-coral-pulse/20 text-primary-fixed border border-coral-pulse/30 text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                {quizResult ? 'Your AI Career Match' : 'Recommended Starting Path'}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-amber-glow text-label-sm font-bold">
                {activeCareer.match} Match • {activeCareer.category}
              </span>
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl sunrise-gradient flex items-center justify-center text-white shrink-0 shadow-lg">
                <span className="material-symbols-outlined text-[28px]">{activeCareer.icon}</span>
              </div>
              <div>
                <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-white">
                  {activeCareer.title}
                </h2>
                <p className="text-label-md text-amber-glow font-medium mt-0.5">
                  Typical Range: {activeCareer.salary}
                </p>
              </div>
            </div>

            <p className="font-body-md text-body-md text-surface-white/80 mb-6 max-w-2xl">
              {activeCareer.summary}
            </p>

            {/* Key Skills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {activeCareer.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-label-sm text-surface-white/90"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/dashboard/roadmap"
                className="sunrise-gradient text-on-primary font-label-md text-label-md px-6 py-3 rounded-xl hover:shadow-lg sunrise-shadow transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View My Roadmap</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/dashboard/quiz"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-label-md text-label-md text-white transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">refresh</span>
                <span>{quizResult ? 'Retake Quiz' : 'Take 2-Min Quiz'}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Gentle Nudges */}
        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-title-md text-title-md font-bold text-deep-indigo dark:text-surface-white">
                Gentle Nudges
              </h3>
              <span className="material-symbols-outlined text-coral-pulse">notifications_active</span>
            </div>

            <div className="flex flex-col gap-4">
              {nudges.map((nudge) => (
                <div
                  key={nudge.title}
                  className="p-4 rounded-2xl bg-surface-container-low dark:bg-white/5 border border-surface-variant/40 dark:border-white/10"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${nudge.accent}`}>
                      <span className="material-symbols-outlined text-[18px]">{nudge.icon}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-title-md text-label-md font-bold text-deep-indigo dark:text-surface-white">
                        {nudge.title}
                      </h4>
                      <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 mt-1">
                        {nudge.desc}
                      </p>
                      <Link
                        to={nudge.to}
                        className="inline-flex items-center gap-1 text-label-sm font-semibold text-coral-pulse hover:underline mt-2"
                      >
                        {nudge.actionLabel}
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
