import React from "react";
import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const About = () => {
  return (
    <AnimatedJumbo>
      <section
        id="about"
        className="mx-auto mb-20 flex w-full flex-col px-5 md:max-w-2xl md:px-0 xl:max-w-4xl"
      >
        <AnimatedJumbo>
          <h1 className="text-shadow-light dark:text-shadow mb-8 mt-4 text-center text-3xl font-semibold italic text-slate-800 dark:text-white md:text-left md:text-[40px]">
            <TranslationWrapper translationKey="about.title" />
          </h1>
        </AnimatedJumbo>
        <article className="flex w-full flex-col items-center gap-8 md:max-w-2xl md:flex-row xl:max-w-4xl">
          <div className="order-2 space-y-4 text-sm text-slate-800 dark:text-gray-300 md:order-1 md:text-base">
            <p>
              <TranslationWrapper translationKey="about.p1" />
            </p>
            <p>
              <TranslationWrapper translationKey="about.p2" />
            </p>
            <p>
              <TranslationWrapper translationKey="about.p3" />
            </p>
          </div>
          <picture className="order-1 flex w-full items-center justify-center rounded-xl md:order-2 lg:mb-0">
            <div className="max-h-72 max-w-xs animate-gradient-flow rounded-xl bg-gradient-to-tr from-cyan-500 via-white to-cyan-400 bg-[length:200%_200%] p-1 shadow-lg shadow-cyan-500/20">
              <img
                className="max-h-[250px] max-w-[250px] rounded-xl object-cover p-1"
                src="https://res.cloudinary.com/smartpocket/image/upload/v1744844774/porfolio/IMG_2751_nttih5.jpg"
                alt="José Mauricio Ocampo — OT/IT Convergence Engineer"
              />
            </div>
          </picture>
        </article>
      </section>
    </AnimatedJumbo>
  );
};

export { About };
