"use client";

import { useTranslation } from "react-i18next";
import { AiOutlineGithub } from "react-icons/ai";
import { MdOpenInNew } from "react-icons/md";
import TranslationWrapper from "./TranslationWrapper";

const CASE_FIELDS = [
  { label: "problemLabel", field: "problem" },
  { label: "builtLabel", field: "built" },
  { label: "stackLabel", field: "stack" },
  { label: "outcomeLabel", field: "outcome" },
];

const ASKILL_MODULES = ["tenancy", "hse", "cmms", "iiot"];

const PIPELINE = [
  { id: "modbus", zone: "ot", name: "Modbus TCP" },
  { id: "nodered", zone: "ot", name: "Node-RED" },
  { id: "mqtt", zone: "bridge", name: "Mosquitto", detailKey: "mqttDetail" },
  { id: "timescale", zone: "it", name: "TimescaleDB" },
  { id: "grafana", zone: "it", name: "Grafana" },
];

const SUZUKI_METRICS = ["cycle", "energy", "availability"];

const SUZUKI_TAGS = [
  "Mitsubishi",
  "CC-Link",
  "EtherNet/IP",
  "Modbus",
  "Yaskawa",
  "Panasonic",
  "VFDs",
  "TPM/RCM",
];

const linkClass =
  "inline-flex h-10 items-center gap-2 rounded-lg border border-cyan-500 bg-[#1b2129] px-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-cyan-500 hover:text-[#1b2129] dark:border-cyan-300 dark:hover:bg-cyan-300 dark:hover:text-[#1b2129]";

const AskillModules = () => (
  <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/[0.04] p-4 dark:border-cyan-300/25 dark:bg-cyan-300/[0.04]">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
      <TranslationWrapper translationKey="portfolio.projects.askill.modulesCaption" />
    </p>
    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {ASKILL_MODULES.map((moduleId) => (
        <li
          key={moduleId}
          className="rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900/50 dark:text-gray-200"
        >
          <TranslationWrapper translationKey={`portfolio.projects.askill.modules.${moduleId}`} />
        </li>
      ))}
    </ul>
  </div>
);

const TelemetryPipeline = () => {
  const { t } = useTranslation();

  return (
  <div
    className="rounded-xl border border-cyan-500/30 bg-slate-950/[0.03] p-4 dark:border-cyan-300/25 dark:bg-slate-950/40"
    role="img"
    aria-label={t("portfolio.projects.telemetry.pipeline.aria")}
  >
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
      <TranslationWrapper translationKey="portfolio.projects.telemetry.pipeline.caption" />
    </p>
    <ol className="mt-4 flex flex-col gap-1 md:flex-row md:items-stretch">
      {PIPELINE.map((step, index) => (
        <li key={step.id} className="flex min-w-0 flex-1 flex-col md:flex-row md:items-stretch">
          <div className="flex min-w-0 flex-1 flex-col justify-center rounded-lg border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/70">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-600/80 dark:text-cyan-300/80">
              {step.zone === "it" ? (
                <TranslationWrapper translationKey="portfolio.projects.telemetry.pipeline.itNet" />
              ) : step.zone === "ot" ? (
                <TranslationWrapper translationKey="portfolio.projects.telemetry.pipeline.otNet" />
              ) : (
                "MQTT"
              )}
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {step.name}
            </span>
            {step.detailKey && (
              <span className="text-xs text-slate-500 dark:text-gray-400">
                <TranslationWrapper
                  translationKey={`portfolio.projects.telemetry.pipeline.${step.detailKey}`}
                />
              </span>
            )}
          </div>
          {index < PIPELINE.length - 1 && (
            <span
              className="flex items-center justify-center px-1 text-cyan-500 dark:text-cyan-300"
              aria-hidden="true"
            >
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
    <p className="mt-4 text-sm text-slate-600 dark:text-gray-400">
      <TranslationWrapper translationKey="portfolio.projects.telemetry.pipeline.honesty" />
    </p>
  </div>
  );
};

const SuzukiMetrics = () => (
  <div>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {SUZUKI_METRICS.map((metric) => (
        <div key={metric} className="border-l-2 border-cyan-500 pl-3 dark:border-cyan-300">
          <p className="font-display text-2xl font-bold tracking-tight text-cyan-700 dark:text-cyan-300 md:text-3xl">
            <TranslationWrapper
              translationKey={`portfolio.projects.suzuki.metrics.${metric}.value`}
            />
          </p>
          <p className="mt-1 text-sm text-slate-700 dark:text-gray-300">
            <TranslationWrapper
              translationKey={`portfolio.projects.suzuki.metrics.${metric}.label`}
            />
          </p>
        </div>
      ))}
    </div>
    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
      <TranslationWrapper translationKey="portfolio.projects.suzuki.tagsLabel" />
    </p>
    <ul className="mt-3 flex flex-wrap gap-2">
      {SUZUKI_TAGS.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-600 dark:text-gray-300"
        >
          {tag}
        </li>
      ))}
    </ul>
  </div>
);

const PermitShot = ({ src, altKey, captionKey }) => {
  const { t } = useTranslation();

  return (
    <figure>
      <img
        src={src}
        alt={t(altKey)}
        loading="lazy"
        className="w-full rounded-xl border border-cyan-500/40 dark:border-cyan-300/40"
      />
      <figcaption className="mt-2 text-xs text-slate-500 dark:text-gray-400">
        <TranslationWrapper translationKey={captionKey} />
      </figcaption>
    </figure>
  );
};

const VISUALS = {
  modules: AskillModules,
  pipeline: TelemetryPipeline,
  metrics: SuzukiMetrics,
};

const Project = ({
  slug,
  index,
  visual,
  image,
  imageAltKey,
  imageCaptionKey,
  links,
  flagship = false,
}) => {
  const base = `portfolio.projects.${slug}`;
  const Visual = VISUALS[visual];

  return (
    <article className="group mb-8 w-full rounded-2xl border border-slate-200 bg-white/60 p-5 transition duration-500 hover:-translate-y-1 hover:border-cyan-600/70 hover:shadow-[0_18px_40px_-28px_rgba(8,145,178,0.65)] dark:border-slate-700 dark:bg-slate-900/30 dark:hover:border-cyan-300/60 md:p-7">
      <header className="mb-5 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-cyan-600/80 dark:text-cyan-300/80">{index}</span>
          {flagship && (
            <span className="rounded-full border border-cyan-500/50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-600 dark:border-cyan-300/50 dark:text-cyan-300">
              <TranslationWrapper translationKey="portfolio.projects.flagship" />
            </span>
          )}
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300">
          <TranslationWrapper translationKey={`${base}.role`} />
        </p>
        <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white md:text-2xl">
          <TranslationWrapper translationKey={`${base}.title`} />
        </h2>
      </header>

      {visual === "shot" ? (
        <PermitShot src={image} altKey={imageAltKey} captionKey={imageCaptionKey} />
      ) : (
        Visual && <Visual />
      )}

      <dl className="mt-6 grid gap-5">
        {CASE_FIELDS.map(({ label, field }) => (
          <div key={field}>
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-300">
              <TranslationWrapper translationKey={`portfolio.projects.${label}`} />
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-gray-300 md:text-base">
              <TranslationWrapper translationKey={`${base}.${field}`} />
            </dd>
          </div>
        ))}
      </dl>

      {links?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.kind === "repo" ? (
                <AiOutlineGithub className="h-4 w-4" aria-hidden="true" />
              ) : (
                <MdOpenInNew className="h-4 w-4" aria-hidden="true" />
              )}
              <TranslationWrapper translationKey={link.labelKey} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

export { Project };
