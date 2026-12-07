import React from "react";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const COLUMNS = [
  { id: "ot", titleKey: "stack.ot.title", itemsKey: "stack.ot.items" },
  {
    id: "reliability",
    titleKey: "stack.reliability.title",
    itemsKey: "stack.reliability.items",
  },
  {
    id: "software",
    titleKey: "stack.software.title",
    itemsKey: "stack.software.items",
  },
];

const Skills = () => {
  return (
    <section
      id="stack"
      className="mx-auto mb-20 flex flex-col items-center justify-center px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
    >
      <div className="flex w-full flex-1 flex-col text-center md:text-left">
        <AnimatedJumbo>
          <h1 className="text-shadow-light dark:text-shadow mb-8 mt-4 text-3xl font-bold italic text-slate-800 dark:text-white md:text-[40px]">
            <TranslationWrapper translationKey="stack.title" />
          </h1>
        </AnimatedJumbo>
        <p className="mb-12 text-sm font-normal text-slate-800 dark:text-gray-300 md:text-xl">
          <TranslationWrapper translationKey="stack.description" />
        </p>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <AnimatedJumbo key={column.id}>
              <div className="flex flex-col gap-3 text-left">
                <h2 className="text-lg font-semibold text-cyan-500 dark:text-cyan-300">
                  <TranslationWrapper translationKey={column.titleKey} />
                </h2>
                <p className="text-sm text-slate-800 dark:text-gray-300 md:text-base">
                  <TranslationWrapper translationKey={column.itemsKey} />
                </p>
              </div>
            </AnimatedJumbo>
          ))}
        </div>

        <p className="mt-10 text-sm italic text-slate-500 dark:text-gray-400">
          <TranslationWrapper translationKey="stack.depthNote" />
        </p>
      </div>
    </section>
  );
};

export { Skills };
