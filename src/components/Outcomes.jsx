import React from "react";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const CV_URL =
  "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";

const METRIC_KEYS = [
  "cycleTime",
  "energy",
  "availability",
  "team",
  "fat",
  "years",
];

const Outcomes = () => {
  return (
    <section
      id="outcomes"
      className="mx-auto mb-20 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <AnimatedJumbo>
        <h1 className="font-display text-shadow-light dark:text-shadow mb-8 mt-4 text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-left md:text-[40px]">
          <TranslationWrapper translationKey="outcomes.title" />
        </h1>
      </AnimatedJumbo>
      <p className="mb-10 w-full text-sm font-normal text-slate-800 dark:text-gray-300 md:mb-12 md:text-xl">
        <TranslationWrapper translationKey="outcomes.description" />
      </p>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
        {METRIC_KEYS.map((key) => (
          <AnimatedJumbo key={key}>
            <div className="flex flex-col gap-2 border-l-2 border-cyan-500 pl-4 dark:border-cyan-300">
              <span className="font-display text-3xl font-bold tracking-tight text-cyan-700 dark:text-cyan-300 md:text-4xl">
                <TranslationWrapper
                  translationKey={`outcomes.metrics.${key}.value`}
                />
              </span>
              <span className="text-sm leading-snug text-slate-700 dark:text-gray-300 md:text-base">
                <TranslationWrapper
                  translationKey={`outcomes.metrics.${key}.label`}
                />
              </span>
            </div>
          </AnimatedJumbo>
        ))}
      </div>

      <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-700">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
          <TranslationWrapper translationKey="outcomes.protocolsLabel" />
        </p>
        <p className="mt-3 text-sm text-slate-700 dark:text-gray-300 md:text-base">
          <TranslationWrapper translationKey="outcomes.protocols" />
        </p>
        <p className="mt-6 text-sm text-slate-500 dark:text-gray-400">
          <TranslationWrapper translationKey="outcomes.footnote" />{" "}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cyan-700 underline-offset-2 hover:underline dark:text-cyan-300"
          >
            <TranslationWrapper translationKey="outcomes.cvLink" />
          </a>
        </p>
      </div>
    </section>
  );
};

export { Outcomes };
