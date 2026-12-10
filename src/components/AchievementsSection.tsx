import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Check, Copy, ExternalLink, Pencil, Plus, Trash2, X } from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  type AchievementCategory,
  type AchievementEntry,
} from '../data/portfolio';

const STORAGE_KEY = 'et_gunadeep_achievements_v1';

interface FormState {
  title: string;
  organization: string;
  category: AchievementCategory;
  date: string;
  description: string;
  credentialUrl: string;
}

const INITIAL_FORM: FormState = {
  title: '',
  organization: '',
  category: 'Certifications',
  date: '',
  description: '',
  credentialUrl: '',
};

export function AchievementsSection() {
  const [entries, setEntries] = useState<AchievementEntry[]>([]);
  const [activeCategory, setActiveCategory] = useState<'All' | AchievementCategory>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setEntries(parsed);
      }
    } catch {
      // Ignore malformed storage values
    }
  }, []);

  const persistEntries = (next: AchievementEntry[]) => {
    setEntries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const openAddModal = (presetCategory?: AchievementCategory) => {
    setEditingId(null);
    setForm({
      ...INITIAL_FORM,
      category: presetCategory ?? (activeCategory === 'All' ? 'Certifications' : activeCategory),
    });
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (entry: AchievementEntry) => {
    setEditingId(entry.id);
    setForm({
      title: entry.title,
      organization: entry.organization,
      category: entry.category,
      date: entry.date,
      description: entry.description,
      credentialUrl: entry.credentialUrl ?? '',
    });
    setFormError(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setFormError(null);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedTitle = form.title.trim();
    const trimmedOrg = form.organization.trim();
    const trimmedDesc = form.description.trim();
    const trimmedUrl = form.credentialUrl.trim();

    if (!trimmedTitle || !trimmedOrg) {
      setFormError('Please enter both a title and an issuing organization or event name.');
      return;
    }

    if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
      setFormError('Credential link must start with https:// or http://.');
      return;
    }

    const record: AchievementEntry = {
      id: editingId ?? `ach_${Date.now()}`,
      title: trimmedTitle,
      organization: trimmedOrg,
      category: form.category,
      date: form.date.trim() || 'Date not specified',
      description: trimmedDesc,
      credentialUrl: trimmedUrl || undefined,
    };

    if (editingId) {
      persistEntries(entries.map((item) => (item.id === editingId ? record : item)));
    } else {
      persistEntries([record, ...entries]);
    }
    closeModal();
  };

  const handleDelete = (id: string) => {
    persistEntries(entries.filter((item) => item.id !== id));
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(entries, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const visibleEntries =
    activeCategory === 'All'
      ? entries
      : entries.filter((entry) => entry.category === activeCategory);

  const visiblePlaceholders =
    activeCategory === 'All'
      ? ACHIEVEMENT_CATEGORIES.filter(
          (cat) => !entries.some((entry) => entry.category === cat.key)
        )
      : ACHIEVEMENT_CATEGORIES.filter(
          (cat) =>
            cat.key === activeCategory && !entries.some((entry) => entry.category === cat.key)
        );

  return (
    <section id="achievements" className="border-b border-[#DBEAFE] bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
              05 · Credentials &amp; Recognition
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Achievements &amp; Certifications
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
              Verified academic milestones, technical certifications, hackathons, coding
              competitions, workshops, technical events, and project achievements. Add or update
              entries anytime without fabricated placeholders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#BAE6FD] bg-[#F0F8FF] px-4 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#2563EB]"
              >
                {copiedJson ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Export JSON</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => openAddModal()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              <span>Add Achievement</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="mt-8 flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-[#DBEAFE] bg-[#F0F8FF] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeCategory === 'All'
                ? 'bg-[#2563EB] text-white shadow-sm'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            All ({entries.length})
          </button>
          {ACHIEVEMENT_CATEGORIES.map((category) => {
            const count = entries.filter((e) => e.category === category.key).length;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  activeCategory === category.key
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {category.key}
                {count > 0 ? ` (${count})` : ''}
              </button>
            );
          })}
        </div>

        {/* Saved User Entries */}
        {visibleEntries.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleEntries.map((entry) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="surface-glass-interactive flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {entry.category}
                      <span className="mx-1.5 text-[#94A3B8]">·</span>
                      <span className="font-mono font-normal text-[#64748B] tabular-nums">
                        {entry.date}
                      </span>
                    </p>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(entry)}
                        aria-label={`Edit ${entry.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#F0F8FF] hover:text-[#2563EB]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id)}
                        aria-label={`Delete ${entry.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#334155]">{entry.organization}</p>
                  {entry.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {entry.description}
                    </p>
                  )}
                </div>

                {entry.credentialUrl && (
                  <div className="mt-5 border-t border-[#DBEAFE] pt-4">
                    <a
                      href={entry.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {/* Editable Category Placeholders (Zero Invented Credentials) */}
        {visiblePlaceholders.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePlaceholders.map((slot, idx) => (
              <motion.div
                key={slot.key}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#93C5FD] bg-[#F0F8FF]/65 p-6 transition-colors hover:border-[#38BDF8] hover:bg-[#F0F8FF]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[#64748B]">
                      {slot.key} <span className="mx-1 text-[#94A3B8]">·</span> Ready to Add
                    </p>
                    <Award className="h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-[#0F172A]">
                    {slot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{slot.promptHint}</p>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => openAddModal(slot.key)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add {slot.key} Entry</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Achievement Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#DBEAFE] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="achievement-modal-title"
                className="font-display text-xl font-bold text-[#0F172A]"
              >
                {editingId ? 'Edit Achievement' : 'Add Achievement or Certification'}
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#F0F8FF] text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="ach-category"
                  className="block text-xs font-semibold text-[#334155]"
                >
                  Category
                </label>
                <select
                  id="ach-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      category: e.target.value as AchievementCategory,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                >
                  {ACHIEVEMENT_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ach-title" className="block text-xs font-semibold text-[#334155]">
                  Title <span className="text-[#2563EB]">*</span>
                </label>
                <input
                  id="ach-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Python for Data Science Certification"
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ach-org" className="block text-xs font-semibold text-[#334155]">
                    Issuer / Event <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="ach-org"
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, organization: e.target.value }))
                    }
                    placeholder="e.g., REVA University / Coursera"
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ach-date" className="block text-xs font-semibold text-[#334155]">
                    Date / Year
                  </label>
                  <input
                    id="ach-date"
                    type="text"
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                    placeholder="e.g., March 2026"
                    className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ach-desc" className="block text-xs font-semibold text-[#334155]">
                  Summary
                </label>
                <textarea
                  id="ach-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Briefly describe what you built, learned, or achieved."
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ach-url" className="block text-xs font-semibold text-[#334155]">
                  Credential or Certificate URL (optional)
                </label>
                <input
                  id="ach-url"
                  type="url"
                  value={form.credentialUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, credentialUrl: e.target.value }))
                  }
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  {editingId ? 'Save Changes' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
