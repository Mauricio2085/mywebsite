import React from "react";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const METRIC_KEYS = ["cycleTime", "energy", "availability", "team", "fat", "years"];

const Outcomes = () => {
  return (
    <section
      id="outcomes"
      className="mx-auto mb-20 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <AnimatedJumbo>
        <h1 className="text-shadow-light dark:text-shadow mb-8 mt-4 text-center text-3xl font-semibold italic text-slate-800 dark:text-white md:text-left md:text-[40px]">
          <TranslationWrapper translationKey="outcomes.title" />
        </h1>
      </AnimatedJumbo>
      <p className="mb-10 w-full text-sm font-normal text-slate-800 dark:text-gray-300 md:mb-12 md:text-xl">
        <TranslationWrapper translationKey="outcomes.description" />
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {METRIC_KEYS.map((key) => (
          <AnimatedJumbo key={key}>
            <div className="flex flex-col gap-2 border-l-2 border-cyan-500 pl-4 dark:border-cyan-300">
              <span className="text-2xl font-semibold text-cyan-500 dark:text-cyan-300 md:text-3xl">
                <TranslationWrapper translationKey={`outcomes.metrics.${key}.value`} />
              </span>
              <span className="text-sm text-slate-800 dark:text-gray-300 md:text-base">
                <TranslationWrapper translationKey={`outcomes.metrics.${key}.label`} />
              </span>
            </div>
          </AnimatedJumbo>
        ))}
      </div>
      <p className="mt-10 text-sm italic text-slate-500 dark:text-gray-400">
        <TranslationWrapper translationKey="outcomes.footnote" />
      </p>
    </section>
  );
};

export { Outcomes };
