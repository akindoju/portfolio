import { SectionHeader } from "@/utils/SectionHeader";
import { Project } from "./Project";
import styles from "./Projects.module.scss";

export const Projects = () => {
  return (
    <section className="section-wrapper" id="projects">
      <SectionHeader title="Projects" dir="r" />

      <div className={styles.projects}>
        {projects.map((project) => {
          return <Project key={project.title} {...project} />;
        })}
      </div>
    </section>
  );
};

const projects = [
  {
    title: "Affixdot",
    imgSrc: "/images/affixdot.png",
    projectLink: "https://affixdot.com",
    tech: ["React Native", "Typescript", "NestJS", "Stripe", "Firebase"],
    description:
      "A cross-platform event management app on iOS, Android and web, built from its early stages through to a 4.9 store rating.",
    modalContent: (
      <>
        <p>
          A cross-platform event management app, built from its early stages
          through to launch on iOS and Android, where it holds a 4.9 average
          store rating.
        </p>
        <p>
          It uses location and interests to surface events happening nearby,
          and carries a user all the way through to a completed ticket
          purchase on Stripe without leaving the app.
        </p>
        <p>
          The real-time layer covers video conferencing, direct chat and group
          chats provisioned dynamically per event type, holding 99.7%
          connection reliability at up to 1,000 concurrent users. Access is
          separated by role, so organisers, attendees and admins each see only
          what belongs to them.
        </p>
        <p>
          I worked across the mobile app, the web platform and the NestJS
          backend behind both.
        </p>
      </>
    ),
  },
];
