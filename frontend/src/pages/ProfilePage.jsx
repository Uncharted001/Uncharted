import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { CAREERS } from '../data/careers';

const BOARDS = ['', 'CBSE', 'ICSE', 'State Board', 'IB', 'Cambridge / IGCSE', 'Other'];
const GRADES = ['', '10th', '11th', '12th', 'Undergraduate', 'Graduate', 'Working Professional'];

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || '',
    board: user?.profile?.board || '',
    grade: user?.profile?.grade || '',
    quizResult: user?.profile?.quizResult || '',
  });
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!form.name.trim() || form.name.trim().length < 2) {
      setErrorMsg('Name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        name: form.name.trim(),
        board: form.board,
        grade: form.grade,
        quizResult: form.quizResult,
      });
      setSuccessMsg('Profile updated successfully!');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Recently';

  return (
    <DashboardLayout
      title="Profile & Settings"
      subtitle="Keep your academic details and career preferences up to date."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 sm:p-8 border border-surface-variant/50 dark:border-white/10 shadow-sm flex flex-col gap-5"
        >
          <h2 className="font-title-md text-title-md font-bold text-deep-indigo dark:text-surface-white">
            Personal & Academic Details
          </h2>

          {successMsg && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-coral-pulse/15 border border-coral-pulse/30 text-deep-indigo dark:text-surface-white text-label-md">
              <span className="material-symbols-outlined text-coral-pulse text-[18px]">check_circle</span>
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-error-container text-error text-label-md">
              <span className="material-symbols-outlined text-[18px]">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="profile-name" className="font-label-md text-label-md">
              Full Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={form.name}
              onChange={handleChange('name')}
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant dark:border-white/10 text-on-surface dark:text-surface-white focus:outline-none focus:ring-2 focus:ring-coral-pulse/30 focus:border-coral-pulse"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-board" className="font-label-md text-label-md">
                Education Board
              </label>
              <select
                id="profile-board"
                value={form.board}
                onChange={handleChange('board')}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant dark:border-white/10 text-on-surface dark:text-surface-white focus:outline-none focus:ring-2 focus:ring-coral-pulse/30 focus:border-coral-pulse"
              >
                {BOARDS.map((b) => (
                  <option key={b || 'none'} value={b} className="text-deep-indigo">
                    {b || 'Select board...'}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="profile-grade" className="font-label-md text-label-md">
                Current Class / Stage
              </label>
              <select
                id="profile-grade"
                value={form.grade}
                onChange={handleChange('grade')}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant dark:border-white/10 text-on-surface dark:text-surface-white focus:outline-none focus:ring-2 focus:ring-coral-pulse/30 focus:border-coral-pulse"
              >
                {GRADES.map((g) => (
                  <option key={g || 'none'} value={g} className="text-deep-indigo">
                    {g || 'Select grade...'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="profile-career" className="font-label-md text-label-md">
              Target Career Match
            </label>
            <select
              id="profile-career"
              value={form.quizResult}
              onChange={handleChange('quizResult')}
              className="w-full px-4 py-3 rounded-xl bg-surface-container-low dark:bg-white/5 border border-outline-variant dark:border-white/10 text-on-surface dark:text-surface-white focus:outline-none focus:ring-2 focus:ring-coral-pulse/30 focus:border-coral-pulse"
            >
              <option value="" className="text-deep-indigo">
                Not selected (take the quiz!)
              </option>
              {CAREERS.map((c) => (
                <option key={c.id} value={c.title} className="text-deep-indigo">
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="sunrise-gradient text-on-primary font-label-md text-label-md px-6 py-3.5 rounded-xl hover:shadow-lg sunrise-shadow transition-all flex items-center gap-2 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[18px]">
                {saving ? 'progress_activity' : 'save'}
              </span>
              <span>{saving ? 'Saving Changes…' : 'Save Profile'}</span>
            </button>
          </div>
        </form>

        {/* Account Summary Card */}
        <div className="bg-surface-white dark:bg-deep-indigo/60 rounded-[24px] p-6 border border-surface-variant/50 dark:border-white/10 shadow-sm flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-title-md text-title-md font-bold text-deep-indigo dark:text-surface-white mb-4">
              Account Info
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60">
                  Email Address
                </p>
                <p className="font-label-md text-deep-indigo dark:text-surface-white break-all">
                  {user?.email}
                </p>
              </div>
              <div>
                <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60">
                  Role
                </p>
                <span className="inline-block mt-1 px-3 py-1 rounded-full bg-tertiary-fixed dark:bg-tertiary/20 text-tertiary dark:text-tertiary-fixed text-label-sm font-semibold capitalize">
                  {user?.role || 'student'}
                </span>
              </div>
              <div>
                <p className="text-label-sm text-on-surface-variant dark:text-surface-variant/60">
                  Member Since
                </p>
                <p className="font-label-md text-deep-indigo dark:text-surface-white">
                  {joinedDate}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="w-full py-3 rounded-xl border border-error/40 text-error font-label-md text-label-md hover:bg-error-container/50 dark:hover:bg-error/15 transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
