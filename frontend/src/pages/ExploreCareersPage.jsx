import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { CAREERS } from '../data/careers';

const CATEGORIES = ['All', 'Safe', 'In-Demand', 'Unconventional'];

export default function ExploreCareersPage() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [savedIds, setSavedIds] = useState([]);
  const [savingId, setSavingId] = useState('');
  const [toast, setToast] = useState('');

  const storageKey = `uncharted_saved_${user?.id || 'guest'}`;

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
      setSavedIds(Array.isArray(stored) ? stored : []);
    } catch {
      setSavedIds([]);
    }
  }, [storageKey]);

  const toggleSave = (id) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((item) => item !== id)
      : [...savedIds, id];
    setSavedIds(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };

  const handleSetActivePath = async (career) => {
    setSavingId(career.id);
    try {
      await updateProfile({ quizResult: career.title });
      setToast(`${career.title} set as your active career path!`);
      setTimeout(() => setToast(''), 3000);
    } catch {
      setToast('Could not update career path. Check your connection.');
      setTimeout(() => setToast(''), 3000);
    } finally {
      setSavingId('');
    }
  };

  const filtered = CAREERS.filter((c) => {
    const matchesCategory = category === 'All' || c.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout
      title="Explore Careers & Degrees"
      subtitle="Compare Safe, In-Demand, and Unconventional paths curated by AI."
    >
      {toast && (
        <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-coral-pulse/15 border border-coral-pulse/30 text-deep-indigo dark:text-surface-white text-label-md">
          <span className="material-symbols-outlined text-coral-pulse text-[18px]">check_circle</span>
          <span>{toast}</span>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8">
        <div className="relative flex-1 max-w-md">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-surface-white/40 text-[20px]">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles or skills (e.g. Figma, Python)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface-white dark:bg-white/5 border border-outline-variant dark:border-white/10 text-on-surface dark:text-surface-white placeholder:text-on-surface-variant/50 dark:placeholder:text-surface-white/30 focus:outline-none focus:ring-2 focus:ring-coral-pulse/30 focus:border-coral-pulse"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2.5 rounded-xl font-label-md text-label-md transition-all ${
                category === cat
                  ? 'sunrise-gradient text-on-primary shadow-md'
                  : 'bg-surface-white dark:bg-white/5 border border-surface-variant/60 dark:border-white/10 text-on-surface-variant dark:text-surface-variant hover:border-coral-pulse'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Career Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-12 text-center border border-surface-variant/50 dark:border-white/10">
          <span className="material-symbols-outlined text-[40px] text-coral-pulse mb-2">search_off</span>
          <h3 className="font-title-md text-title-md font-bold text-deep-indigo dark:text-surface-white">
            No matching careers found
          </h3>
          <p className="text-body-md text-on-surface-variant dark:text-surface-variant/70 mt-1">
            Try clearing your search or switching category filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((career) => {
            const isSaved = savedIds.includes(career.id);
            const isActive =
              user?.profile?.quizResult?.toLowerCase() === career.title.toLowerCase();

            return (
              <div
                key={career.id}
                className={`bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border transition-all duration-300 flex flex-col justify-between ${
                  isActive
                    ? 'border-coral-pulse ring-2 ring-coral-pulse/20 shadow-lg'
                    : 'border-surface-variant/50 dark:border-white/10 hover:shadow-lg'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-primary-fixed/60 dark:bg-coral-pulse/20 text-primary dark:text-coral-pulse flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">{career.icon}</span>
                      </div>
                      <div>
                        <span className="text-label-sm font-semibold text-coral-pulse">
                          {career.category} • {career.match} fit
                        </span>
                        <h3 className="font-title-md text-title-md font-bold text-deep-indigo dark:text-surface-white">
                          {career.title}
                        </h3>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSave(career.id)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        isSaved
                          ? 'bg-amber-glow/20 text-amber-glow'
                          : 'bg-surface-container-low dark:bg-white/10 text-on-surface-variant dark:text-surface-white/50 hover:text-coral-pulse'
                      }`}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark career'}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {isSaved ? 'bookmark' : 'bookmark_border'}
                      </span>
                    </button>
                  </div>

                  <p className="text-body-md text-on-surface-variant dark:text-surface-variant/80 mb-4">
                    {career.summary}
                  </p>

                  <div className="mb-4">
                    <p className="text-label-sm font-semibold text-deep-indigo dark:text-surface-white/80 mb-1.5">
                      Top Degree / Entry Options:
                    </p>
                    <ul className="space-y-1">
                      {career.degrees.map((deg) => (
                        <li
                          key={deg}
                          className="text-label-sm text-on-surface-variant dark:text-surface-variant/70 flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-coral-pulse shrink-0" />
                          <span>{deg}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {career.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-surface-container-low dark:bg-white/10 text-label-sm text-on-surface-variant dark:text-surface-variant"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-surface-variant/40 dark:border-white/10 flex items-center justify-between gap-3">
                  <span className="text-label-sm font-semibold text-deep-indigo dark:text-amber-glow">
                    {career.salary}
                  </span>

                  <div className="flex items-center gap-2">
                    {isActive ? (
                      <button
                        onClick={() => navigate('/dashboard/roadmap')}
                        className="px-4 py-2 rounded-xl sunrise-gradient text-on-primary text-label-sm font-semibold flex items-center gap-1"
                      >
                        <span>Roadmap</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSetActivePath(career)}
                        disabled={savingId === career.id}
                        className="px-4 py-2 rounded-xl bg-surface-container dark:bg-white/10 hover:bg-coral-pulse hover:text-white text-deep-indigo dark:text-surface-white text-label-sm font-semibold transition-colors disabled:opacity-50"
                      >
                        {savingId === career.id ? 'Saving…' : 'Set as Path'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
