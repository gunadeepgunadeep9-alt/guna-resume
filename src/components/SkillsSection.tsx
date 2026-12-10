import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-b border-[#DBEAFE] bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
              03 · Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              My Technical Skills
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
              Core languages, web technologies, databases, and AI foundations applied across
              coursework and hands-on projects.
            </p>
          </div>

          {/* Interactive Category Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DBEAFE] bg-[#F0F8FF] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              All Areas
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedCategory === category.id
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {category.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`surface-glass-interactive flex flex-col rounded-2xl p-6 sm:p-7 ${
                  visibleCategories.length === 1 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                      {category.summary}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F8FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <ul
                  className={`mt-6 divide-y divide-[#DBEAFE] border-t border-[#DBEAFE] ${
                    visibleCategories.length === 1
                      ? 'grid grid-cols-1 gap-x-8 sm:grid-cols-2 divide-y-0 pt-4'
                      : ''
                  }`}
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className={`py-3.5 first:pt-4 last:pb-0 ${
                        visibleCategories.length === 1 ? 'border-b border-[#DBEAFE] py-3.5' : ''
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#0F172A]">{skill.name}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                        {skill.context}
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
