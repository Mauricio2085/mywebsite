import { Project } from "./Project";

const CV_URL = "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing";

const PERMITS_SHOT =
  "https://res.cloudinary.com/smartpocket/image/upload/v1760549040/porfolio/dashboard_tqfyoa.png";

const ProjectData = () => {
  const dataProject = [
    {
      id: "askill",
      index: "01",
      visual: "modules",
      flagship: true,
      links: [
        {
          href: "https://www.askillco.com",
          labelKey: "portfolio.projects.siteButton",
          kind: "site",
        },
      ],
    },
    {
      id: "telemetry",
      index: "02",
      visual: "pipeline",
      links: [
        {
          href: "https://github.com/Mauricio2085/ot-it-telemetry-framework",
          labelKey: "portfolio.projects.telemetry.repoButton",
          kind: "repo",
        },
      ],
    },
    {
      id: "suzuki",
      index: "03",
      visual: "metrics",
      links: [
        {
          href: CV_URL,
          labelKey: "portfolio.projects.cvButton",
          kind: "cv",
        },
      ],
    },
    {
      id: "zetinox",
      index: "04",
      enabled: false,
      visual: "shot",
      image: PERMITS_SHOT,
      imageAltKey: "portfolio.projects.zetinox.imageAlt",
      imageCaptionKey: "portfolio.projects.zetinox.imageCaption",
      links: [
        {
          href: "https://permit-management-demo.vercel.app/",
          labelKey: "portfolio.projects.zetinox.demoButton",
          kind: "demo",
        },
        {
          href: "https://github.com/Mauricio2085/permit-management-demo",
          labelKey: "portfolio.projects.githubButton",
          kind: "repo",
        },
      ],
    },
  ];

  return (
    <section className="mb-10 flex w-full flex-col">
      {dataProject
        .filter((project) => project.enabled !== false)
        .map((project) => (
          <Project
            key={project.id}
            slug={project.id}
            index={project.index}
            visual={project.visual}
            image={project.image}
            imageAltKey={project.imageAltKey}
            imageCaptionKey={project.imageCaptionKey}
            links={project.links}
            flagship={project.flagship}
          />
        ))}
    </section>
  );
};

export { ProjectData };
