import { SectionHeader } from "@/utils/SectionHeader";
import { ExperienceItem } from "../ExperienceItem/ExperienceItem";

const experience = [
  {
    title: "Elite Software Automation",
    position: "Senior Software Engineer",
    time: "2025 - Present",
    blurb:
      "ESA builds custom software for service-intensive businesses, the kind still running on spreadsheets, phone calls and manual handoffs. I lead delivery on client projects end to end, with requirements gathered directly from the people whose work is about to change.",
    description: [
      {
        label: "Operations automation",
        text: "A construction services company was scheduling jobs and tracking crews by hand. I built the platform that replaced it: job dispatch, service-request intake, lead-to-job conversion, and a React Native field application sharing live data with the web platform. TypeScript, Next.js, Node.js and PostgreSQL on AWS.",
      },
      {
        label: "AI engineering",
        text: "Build AI agent systems that run multi-stage engineering workflows, using retrieval over vector-indexed code and documentation, structured tool use across steps, and grounding checks that reject output not traceable to source. Built to run unattended, which means cost controls and failure recovery at every stage rather than a happy path.",
      },
      {
        label: "Multi-entity platform",
        text: "A tax group running three separate companies was acquiring clients through three separate manual processes. As lead engineer I delivered the platform that consolidated them in under 2 months: one pipeline from first enquiry through engagement conversion to automated proposal generation.",
      },
      {
        label: "Technical leadership",
        text: "Lead delivery across 2 client projects with teams of 2 to 4 engineers, owning architecture, scope, quality and handoff. Most of that is unblocking people and shaping how a problem gets approached rather than writing the code myself.",
      },
      {
        label: "Delivery breadth",
        text: "Shipped 30+ features across 10+ client products in construction, healthcare, insurance, sports and consulting, including Stripe, Twilio, Customer.io and Sentry integrations and App Store releases.",
      },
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
    position: "Software Engineer II",
    time: "2022 - 2025",
    blurb:
      "A cross-platform event management app, taken from its early stages through to launch on iOS and Android, where it holds a 4.9 average store rating. I worked across the mobile app, the web platform and the backend behind both.",
    description: [
      {
        label: "Growth and retention",
        text: "Drove 79% user growth in a single month by overhauling the interface and fixing the critical bugs that were blocking core flows.",
      },
      {
        label: "Revenue systems",
        text: "Built in-app ticketing on Stripe, taking a user from an event listing through to a completed purchase without leaving the app.",
      },
      {
        label: "Real-time infrastructure",
        text: "Built the real-time layer: video conferencing, chat, and group chats provisioned dynamically per event type, holding 99.7% connection reliability at up to 1,000 concurrent users.",
      },
      {
        label: "Security and access control",
        text: "Designed the authentication and authorisation layer with JWT and OAuth 2.0, using role-based access control to separate organiser, attendee and admin permissions across the platform.",
      },
      {
        label: "CI/CD and delivery",
        text: "Established CI/CD pipelines with automated testing, cutting deployment time by 60% and giving the team a consistent quality gate before every release.",
      },
      {
        label: "Product and growth",
        text: "Worked directly with leadership on product and business decisions, and ran campaigns supporting user acquisition and re-engagement.",
      },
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
    blurb:
      "Custom applications delivered end to end for US-based clients in healthcare and wellness, scoped directly with non-technical business owners. Requirements, architecture, build, deployment and handoff, on my own.",
    description: [
      {
        label: "Practice management",
        text: "Built a dental practice management system consolidating patient records and treatment planning into a single workflow used across daily clinic operations.",
      },
      {
        label: "Operations platform",
        text: "Built a spa and wellness management platform covering appointments, order tracking and delivery management, cutting operational delays by 40% and manual data entry by 50%.",
      },
      {
        label: "Client scoping",
        text: "Translated operational problems described in plain business terms into working systems, which meant doing the requirements work as well as the engineering.",
      },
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
    blurb:
      "First production engineering role, building client-facing web applications in React alongside a .NET backend team.",
    description: [
      {
        text: "Built the frontend for a health management system in React.js, integrated with a .NET API.",
      },
      {
        text: "Migrated legacy code to React.js, cutting technical debt across the codebase.",
      },
      {
        text: "Built mobile-first layouts with CSS Flexbox and Grid, verified across 5 device classes.",
      },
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
