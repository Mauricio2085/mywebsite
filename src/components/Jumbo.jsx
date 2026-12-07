import TranslationWrapper from "./TranslationWrapper";
import AnimatedJumbo from "./AnimatedJumbo";

const CV_URL =
  "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";

const ctaPrimary =
  "inline-flex items-center justify-center rounded-lg border border-cyan-500 bg-[#1b2129] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:hover:bg-cyan-300";

const ctaSecondary =
  "inline-flex items-center justify-center rounded-lg border border-cyan-500 px-5 py-2.5 text-sm font-semibold text-cyan-600 transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:text-cyan-300 dark:hover:bg-cyan-300 dark:hover:text-[#1b2129]";

const OtItDiagram = () => {
  const nodes = [
    {
      titleKey: "jumbo.diagram.ot",
      detailKey: "jumbo.diagram.otDetail",
    },
    {
      titleKey: "jumbo.diagram.edge",
      detailKey: "jumbo.diagram.edgeDetail",
    },
    {
      titleKey: "jumbo.diagram.it",
      detailKey: "jumbo.diagram.itDetail",
    },
  ];

  return (
    <div
      className="w-full border-t border-cyan-500/30 pt-8 dark:border-cyan-300/20"
      role="img"
      aria-label="OT to IT convergence pipeline"
    >
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300 md:text-left">
        <TranslationWrapper translationKey="jumbo.diagram.caption" />
      </p>
      <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4">
        {nodes.map((node, index) => (
          <li key={node.titleKey} className="relative flex flex-col md:pr-6">
            <span className="mb-2 font-mono text-xs text-cyan-600/80 dark:text-cyan-300/80">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-base font-semibold text-slate-900 dark:text-white">
              <TranslationWrapper translationKey={node.titleKey} />
            </span>
            <span className="mt-1 text-sm text-slate-600 dark:text-gray-400">
              <TranslationWrapper translationKey={node.detailKey} />
            </span>
            {index < nodes.length - 1 && (
              <span
                className="mt-3 text-cyan-500 dark:text-cyan-300 md:absolute md:right-0 md:top-8 md:mt-0"
                aria-hidden="true"
              >
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

const Jumbo = () => {
  return (
    <AnimatedJumbo>
      <section
        id="hero"
        className="relative mb-16 w-full overflow-hidden md:mb-24"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.14),_transparent_55%),linear-gradient(180deg,_rgba(148,163,184,0.08),_transparent_40%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.12),_transparent_55%),linear-gradient(180deg,_rgba(15,23,42,0.35),_transparent_45%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.25]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(100,116,139,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          }}
          aria-hidden="true"
        />

        <div className="mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-2xl flex-col justify-center gap-10 px-5 py-10 md:max-w-2xl md:px-0 xl:max-w-4xl">
          <div className="text-center md:text-left">
            <h1 className="text-shadow text-4xl font-bold leading-tight tracking-tight text-cyan-600 drop-shadow-2xl dark:text-cyan-300 sm:text-5xl xl:text-6xl">
              <TranslationWrapper translationKey="jumbo.name" />
            </h1>
            <p className="mt-4 text-lg font-semibold text-slate-800 dark:text-white md:text-xl xl:text-2xl">
              <TranslationWrapper translationKey="jumbo.role" />
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-gray-300 md:mx-0 md:text-lg">
              <TranslationWrapper translationKey="jumbo.support" />
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaPrimary}
              >
                <TranslationWrapper translationKey="jumbo.ctaCv" />
              </a>
              <a href="#portfolio" className={ctaSecondary}>
                <TranslationWrapper translationKey="jumbo.ctaProjects" />
              </a>
              <a href="#contact" className={ctaSecondary}>
                <TranslationWrapper translationKey="jumbo.ctaContact" />
              </a>
            </div>
          </div>

          <OtItDiagram />
        </div>
      </section>
    </AnimatedJumbo>
  );
};

export { Jumbo };
