import { SectionHeader } from "@/utils/SectionHeader";
import { ExperienceItem } from "../ExperienceItem/ExperienceItem";

const experience = [
  {
    title: "Elite Software Automation",
    position: "Senior Software Engineer",
    time: "2025 - Present",
    description: [
      "Built a construction services platform end to end, replacing the client's entire manual scheduling and job-tracking operation: automated job dispatch, service-request intake, lead-to-job conversion, and a React Native field application sharing live data with the web platform.",
      "Delivered the platform behind a three-company tax group, consolidating client acquisition across all three businesses onto a single pipeline, from first enquiry through engagement conversion to automated proposal generation.",
      "Build AI agent systems that execute multi-stage engineering workflows, with retrieval over vector-indexed code and documentation, structured tool use across steps, and grounding checks that reject model output not traceable to source. Designed to run unattended, with cost controls and failure recovery at each stage.",
      "Delivered features across 10+ client products in construction, healthcare, insurance, sports and consulting, integrating Twilio, Customer.io, Stripe and Sentry, including releases to the Apple App Store.",
      "Own delivery end to end, from requirements gathered directly with client stakeholders through architecture and build to QA against written test plans before handoff.",
    ],
    tech: [
      "Typescript",
      "React",
      "NextJS",
      "Node.js",
      "React Native",
      "PostgreSQL",
      "Drizzle ORM",
      "AWS",
      "LLM Agents",
      "Stripe",
      "Twilio",
    ],
  },
  {
    title: "Affixdot",
    position: "Software Engineer",
    time: "2022 - 2025",
    description: [
      "Built and scaled a cross-platform event management app from its early stages through to launch on iOS and Android, where it holds a 4.9 average store rating.",
      "Drove 79% user growth by overhauling the interface and clearing the critical bugs blocking core flows.",
      "Built in-app ticketing on Stripe, taking users from event listing through to completed purchase.",
      "Built the real-time layer, video conferencing, chat and group chats provisioned dynamically per event type, holding 99.7% connection reliability at up to 1,000 concurrent users.",
      "Designed the authentication and authorisation layer with JWT and OAuth 2.0, with role-based access control separating organiser, attendee and admin permissions.",
      "Established CI/CD pipelines with automated testing, cutting deployment time by 60%.",
    ],
    tech: [
      "React Native",
      "Typescript",
      "NestJS",
      "Stripe",
      "Firebase",
      "Agora SDK",
      "AWS",
      "Redux",
    ],
  },
  {
    title: "Freelance",
    position: "Software Engineer",
    time: "2023 - 2024",
    description: [
      "Delivered custom applications end to end for US-based clients in healthcare and wellness, from requirements gathering through architecture, build, deployment and handoff.",
      "Built a dental practice management system consolidating patient records and treatment planning into a single workflow used across daily clinic operations.",
      "Built a spa and wellness management platform covering appointments, order tracking and delivery management, cutting operational delays by 40% and manual data entry by 50%.",
      "Scoped each engagement directly with non-technical business owners, translating operational problems into working systems.",
    ],
    tech: [
      "React",
      "NextJS",
      "Typescript",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Airtable",
    ],
  },
  {
    title: "Pear SDC",
    position: "Frontend Engineer",
    time: "2021",
    description: [
      "First production engineering role, building client-facing web applications alongside a .NET backend team.",
      "Built the user interface for a health management system in React.js against a .NET API.",
      "Migrated legacy code to React.js, cutting technical debt across the codebase.",
      "Built responsive mobile-first layouts with Flexbox and Grid, verified across 5 device classes.",
    ],
    tech: ["React", "Javascript", "CSS & SCSS", "REST APIs"],
  },
];

export const Experience = () => {
  return (
    <section className="section-wrapper" id="experience">
      <SectionHeader title="Experience" dir="l" />
      {experience.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </section>
  );
};
