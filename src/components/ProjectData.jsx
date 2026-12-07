import { Project } from "./Project";
import TranslationWrapper from "./TranslationWrapper";
import ThemeSwitcherHandler from "./ThemeSwitcherHandler";

const icon = (src, alt, className = "w-[24px]") => (
  <img src={src} className={className} alt={alt} />
);

const ProjectData = () => {
  const dataProject = [
    {
      id: 1,
      name: <TranslationWrapper translationKey="portfolio.projects.askill.title" />,
      image:
        "https://res.cloudinary.com/smartpocket/image/upload/v1760549040/porfolio/dashboard_tqfyoa.png",
      description: (
        <TranslationWrapper translationKey="portfolio.projects.askill.description" />
      ),
      demo: "https://www.askillco.com",
      github: null,
      skills: [
        {
          id: 1,
          name: "Next.js",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844558/porfolio/react_r7bgfo.svg",
            "React / Next.js logo"
          ),
        },
        {
          id: 2,
          name: "TypeScript",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844469/porfolio/typescript_jaabhl.svg",
            "TypeScript logo"
          ),
        },
        {
          id: 3,
          name: "PostgreSQL",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844537/porfolio/postgresql_ybzlqh.svg",
            "PostgreSQL logo"
          ),
        },
        {
          id: 4,
          name: "Node",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844549/porfolio/nodejs_pwvwid.svg",
            "Node.js logo",
            "w-[24px] bg-white"
          ),
        },
      ],
    },
    {
      id: 2,
      name: <TranslationWrapper translationKey="portfolio.projects.telemetry.title" />,
      image:
        "https://res.cloudinary.com/smartpocket/image/upload/v1744847884/porfolio/Smart_porfolio_owfc4h.png",
      description: (
        <TranslationWrapper translationKey="portfolio.projects.telemetry.description" />
      ),
      demo: null,
      github: "https://github.com/Mauricio2085/ot-it-telemetry-framework",
      skills: [
        {
          id: 1,
          name: "Docker",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844549/porfolio/nodejs_pwvwid.svg",
            "Node / pipeline logo",
            "w-[24px] bg-white"
          ),
        },
        {
          id: 2,
          name: "PostgreSQL",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844537/porfolio/postgresql_ybzlqh.svg",
            "Timescale / PostgreSQL logo"
          ),
        },
        {
          id: 3,
          name: "TypeScript",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844469/porfolio/typescript_jaabhl.svg",
            "TypeScript logo"
          ),
        },
      ],
    },
    {
      id: 3,
      name: <TranslationWrapper translationKey="portfolio.projects.suzuki.title" />,
      image:
        "https://res.cloudinary.com/smartpocket/image/upload/v1744844774/porfolio/IMG_2751_nttih5.jpg",
      description: (
        <TranslationWrapper translationKey="portfolio.projects.suzuki.description" />
      ),
      demo: "https://drive.google.com/file/d/1fj2d6UDWcFvXW36W7vBSjLvpzcqTvkrl/view?usp=sharing",
      github: null,
      skills: [],
    },
    {
      id: 4,
      name: <TranslationWrapper translationKey="portfolio.projects.zetinox.title" />,
      image:
        "https://res.cloudinary.com/smartpocket/image/upload/v1760549040/porfolio/dashboard_tqfyoa.png",
      description: (
        <TranslationWrapper translationKey="portfolio.projects.zetinox.description" />
      ),
      demo: "https://permit-management-demo.vercel.app/",
      github: "https://github.com/Mauricio2085/permit-management-demo",
      skills: [
        {
          id: 1,
          name: "React",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844558/porfolio/react_r7bgfo.svg",
            "React logo"
          ),
        },
        {
          id: 2,
          name: "TypeScript",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844469/porfolio/typescript_jaabhl.svg",
            "TypeScript logo"
          ),
        },
        {
          id: 3,
          name: "Node",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844549/porfolio/nodejs_pwvwid.svg",
            "Node.js logo",
            "w-[24px] bg-white"
          ),
        },
        {
          id: 4,
          name: "Express",
          icon: <ThemeSwitcherHandler skill="Express" />,
        },
        {
          id: 5,
          name: "PostgreSQL",
          icon: icon(
            "https://res.cloudinary.com/smartpocket/image/upload/v1744844537/porfolio/postgresql_ybzlqh.svg",
            "PostgreSQL logo"
          ),
        },
      ],
    },
  ];

  return (
    <section className="mb-10 flex w-full flex-col items-center justify-center md:justify-center md:justify-items-center md:gap-4">
      {dataProject.map((project) => (
        <Project
          key={project.id}
          projectName={project.name}
          image={project.image}
          description={project.description}
          skills={project.skills}
          demo={project.demo}
          github={project.github}
        />
      ))}
    </section>
  );
};

export { ProjectData };
