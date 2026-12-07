import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const CV_URL =
  "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";

const Jumbo = () => {
  return (
    <AnimatedJumbo>
      <section className="mb-20 w-full px-5 md:flex md:min-h-[350px] md:items-center md:justify-center md:px-0 md:py-0">
        <div className="flex w-full flex-col items-center justify-center md:max-w-2xl md:flex-row md:justify-items-center xl:max-w-4xl xl:items-center xl:justify-center">
          <div className="h-60 w-60 animate-gradient-flow rounded-full bg-gradient-to-tr from-cyan-500 via-white to-cyan-400 bg-[length:200%_200%] p-1 shadow-lg shadow-cyan-500/20">
            <img
              className="h-full w-full rounded-full object-cover p-1"
              src="https://res.cloudinary.com/smartpocket/image/upload/v1744844824/porfolio/IMG_3688_khelzi.jpg"
              alt="José Mauricio Ocampo"
            />
          </div>

          <div className="my-5 w-full text-center md:w-2/3 md:pl-8 md:text-left xl:pl-20">
            <h1 className="text-shadow text-2xl font-bold text-cyan-500 drop-shadow-2xl dark:text-cyan-300 md:text-3xl xl:text-4xl">
              <TranslationWrapper translationKey="jumbo.name" />
            </h1>
            <p className="mt-3 text-base font-semibold text-slate-800 dark:text-white md:text-xl">
              <TranslationWrapper translationKey="jumbo.role" />
            </p>
            <p className="mt-4 text-sm text-slate-800 dark:text-gray-300 md:text-lg">
              <TranslationWrapper translationKey="jumbo.support" />
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-cyan-500 bg-[#1b2129] px-4 py-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:hover:bg-cyan-300"
              >
                <TranslationWrapper translationKey="jumbo.ctaCv" />
              </a>
              <a
                href="#portfolio"
                className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-500 transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:text-cyan-300 dark:hover:bg-cyan-300 dark:hover:text-[#1b2129]"
              >
                <TranslationWrapper translationKey="jumbo.ctaProjects" />
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-500 transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:text-cyan-300 dark:hover:bg-cyan-300 dark:hover:text-[#1b2129]"
              >
                <TranslationWrapper translationKey="jumbo.ctaContact" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </AnimatedJumbo>
  );
};

export { Jumbo };
