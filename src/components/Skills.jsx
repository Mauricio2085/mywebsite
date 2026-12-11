"use client";

import { useTranslation } from "react-i18next";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const COLUMNS = [
  { id: "ot", index: "01" },
  { id: "reliability", index: "02" },
  { id: "software", index: "03" },
];

const DEPTH_ORDER = ["production", "lab", "progress"];

const asGroups = (value) => (Array.isArray(value) ? value : []);

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section
      id="stack"
      className="mx-auto mb-20 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <AnimatedJumbo>
        <h1 className="text-shadow-light dark:text-shadow mb-4 mt-4 text-center font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-left md:text-[40px]">
          <TranslationWrapper translationKey="stack.title" />
        </h1>
      </AnimatedJumbo>
      <p className="mb-8 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-gray-300 md:text-lg">
        <TranslationWrapper translationKey="stack.description" />
      </p>

      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-3 md:gap-4">
        {COLUMNS.map((column, columnIndex) => {
          const groups = asGroups(t(`stack.${column.id}.groups`, { returnObjects: true }))
            .slice()
            .sort((a, b) => DEPTH_ORDER.indexOf(a.depth) - DEPTH_ORDER.indexOf(b.depth));

          return (
            <AnimatedJumbo key={column.id} delay={columnIndex * 0.12}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-700 dark:bg-slate-900/35">
                <p className="font-mono text-[11px] tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
                  {column.index}
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  <TranslationWrapper translationKey={`stack.${column.id}.title`} />
                </h2>

                <div className="mt-5 flex flex-col gap-5">
                  {groups.map((group) => (
                    <div key={group.depth}>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
                        <TranslationWrapper translationKey={`stack.depth.${group.depth}`} />
                      </p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {(Array.isArray(group.items) ? group.items : []).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-snug text-slate-800 dark:text-gray-200"
                          >
                            <span
                              className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-300"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </AnimatedJumbo>
          );
        })}
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-500 dark:text-gray-400">
        <TranslationWrapper translationKey="stack.depthNote" />
      </p>
    </section>
  );
};

export { Skills };
