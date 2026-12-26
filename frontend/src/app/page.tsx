import { Nav } from "./components/Nav";
import { Section } from "./components/Section";
import { achievements, approach, education, experience, profile, projects, repositories, skills } from "./data";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 7 8-7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.4a1.56 1.56 0 0 0 0 3.1ZM5.6 9.75h2.68V18H5.6zM9.98 9.75h2.57v1.13h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.23 1.8 3.23 4.13V18h-2.68v-3.9c0-.93-.02-2.13-1.3-2.13-1.3 0-1.5 1.02-1.5 2.06V18H9.98z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.39.2 2.42.1 2.67.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function Home() {
  const projectCards: {
    name: string;
    field: string;
    points: string[];
    tech: string[];
    repo: string;
    demo?: string;
  }[] = [
    ...projects.map((project) => ({
      name: project.name,
      field: project.field,
      points: project.points,
      tech: project.tech,
      repo: project.repo,
      demo: "demo" in project ? (project.demo as string) : undefined,
    })),
    ...repositories
      .filter((repo) => !projects.some((project) => project.repo === repo.url))
      .map((repo) => ({
        name: repo.name,
        field: ("field" in repo && repo.field) || repo.language,
        points: ("points" in repo && repo.points) || [repo.description],
        tech: ("tech" in repo && repo.tech) || [repo.language],
        repo: repo.url,
        demo: "demo" in repo ? (repo.demo as string) : undefined,
      })),
  ];

  return (
    <div id="top" className="min-h-screen bg-paper">
      <Nav />
      <main>
        <section
          id="about"
          className="section-anchor relative overflow-hidden bg-gradient-to-br from-[#24282f] via-[#363c46] to-[#4a525e] px-6 pb-20 pt-16 text-white md:pt-24"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" />
            <div className="absolute -bottom-10 right-1/4 h-56 w-56 rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:48px_48px]" />
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
                <span className="inline-block h-px w-8 bg-accent" />
                Hi, I am Anubhav
              </p>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg font-medium text-[#d3d9e2] md:text-xl">{profile.title}</p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80">{profile.summary}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90"
                >
                  View Resume
                  <ArrowIcon />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                >
                  Get in touch
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md">
              <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">At a glance</p>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-sm text-white/55">Based in</dt>
                  <dd className="mt-1 text-base font-medium text-white">{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/55">What I enjoy</dt>
                  <dd className="mt-1 text-base font-medium text-white">Backend systems, APIs, automation, reliable data pipelines</dd>
                </div>
                <div>
                  <dt className="text-sm text-white/55">Problem solving</dt>
                  <dd className="mt-1 text-base font-medium text-white">500+ LeetCode problems, 5-star HackerRank ratings</dd>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#d3d9e2] transition hover:border-white hover:bg-white/10"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white/10"
                  >
                    <GitHubIcon />
                  </a>
                  <a
                    href={profile.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-accent/20 font-display text-xs font-semibold text-accent transition hover:border-accent hover:bg-accent/30"
                  >
                    LC
                  </a>
                  <a
                    href={profile.hackerrank}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HackerRank"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#2ec866]/20 font-display text-xs font-semibold text-[#74e6a1] transition hover:border-[#2ec866]"
                  >
                    HR
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white/10"
                  >
                    <MailIcon />
                  </a>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <Section id="approach" eyebrow="The person behind the code" title="How I work" tint>
          <p className="mb-8 max-w-3xl text-base leading-8 text-slate/75">
            I care about the small details that make software dependable, and about leaving every codebase a little
            clearer than I found it.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {approach.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-slate/10 bg-white p-7 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-display text-sm font-semibold text-slate">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-slate">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate/75">{item.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="Where I worked" title="Experience">
          <div className="space-y-6">
            {experience.map((item) => (
              <article
                key={item.role}
                className="rounded-2xl border border-slate/10 bg-white p-7 shadow-sm"
              >
                <div className="flex flex-col gap-3 border-b border-slate/10 pb-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate">{item.role}</h3>
                    <p className="mt-1 text-base font-medium text-primary">{item.company}</p>
                    <p className="mt-1 text-sm text-muted">{item.location}</p>
                  </div>
                  <p className="inline-flex self-start rounded-full bg-accent/15 px-4 py-1.5 text-sm font-medium text-slate">
                    {item.period}
                  </p>
                </div>
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-slate/80 md:text-base">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Academic background" title="Education" tint>
          <article className="rounded-2xl border border-slate/10 bg-white p-7 shadow-sm">
            <p className="text-sm font-medium text-primary">{education[0].period}</p>
            <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-slate">{education[0].degree}</h3>
            <p className="mt-3 text-base font-medium text-slate/85">{education[0].institution}</p>
            <p className="mt-1 text-sm text-muted">{education[0].location}</p>
            <ul className="mt-5 space-y-2">
              {education[0].details.map((detail) => (
                <li key={detail} className="text-sm leading-7 text-slate/75">
                  {detail}
                </li>
              ))}
            </ul>
          </article>
          <div className="mt-6 grid items-start gap-6 md:grid-cols-2">
            {education.slice(1).map((item) => (
              <article key={item.degree} className="rounded-2xl border border-slate/10 bg-white p-7 shadow-sm">
                <p className="text-sm font-medium text-primary">{item.period}</p>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-slate">{item.degree}</h3>
                <p className="mt-3 text-base font-medium text-slate/85">{item.institution}</p>
                <p className="mt-1 text-sm text-muted">{item.location}</p>
                <ul className="mt-5 space-y-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="text-sm leading-7 text-slate/75">
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="What I built" title="Projects">
          <p className="mb-8 max-w-3xl text-base leading-8 text-slate/75">
            Featured work and GitHub projects, all in one place.
          </p>
          <div className="grid gap-6 lg:grid-cols-2">
            {projectCards.map((item) => (
              <article key={item.name} className="flex flex-col rounded-2xl border border-slate/10 bg-paper p-7 shadow-sm">
                <div className="border-b border-slate/10 pb-5">
                  <h3 className="font-display text-xl font-semibold text-slate break-words">{item.name}</h3>
                  <p className="mt-1 text-sm font-medium text-muted">{item.field}</p>
                </div>
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-slate/80">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-4 border-t border-slate/10 pt-5 text-sm font-semibold">
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate transition hover:text-primary"
                  >
                    View code
                    <ArrowIcon />
                  </a>
                  {item.demo && (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-secondary transition hover:text-primary"
                    >
                      Live demo
                      <ArrowIcon />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" eyebrow="What I use" title="Technical Skills" tint>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((group) => (
              <article key={group.label} className="rounded-2xl border border-slate/10 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-slate">{group.label}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate/[0.04] px-3 py-1.5 text-sm text-slate/80 ring-1 ring-slate/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="achievements" eyebrow="Highlights" title="Achievements & Certifications">
          <div className="mb-8 flex flex-wrap gap-4">
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-5 py-2.5 text-sm font-semibold text-slate transition hover:bg-accent/25"
            >
              LeetCode Profile
              <ArrowIcon />
            </a>
            <a
              href={profile.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2ec866]/15 px-5 py-2.5 text-sm font-semibold text-[#1d8a46] transition hover:bg-[#2ec866]/25"
            >
              HackerRank Profile
              <ArrowIcon />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {achievements.map((item) => (
              <div key={item} className="flex gap-4 rounded-2xl border border-slate/10 bg-white p-6">
                <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-accent/20 text-slate" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                    <path d="M10 1.5 12.4 7l6 .5-4.6 3.9 1.4 5.9L10 14.3l-5.2 3 1.4-5.9L1.6 7.5l6-.5z" />
                  </svg>
                </span>
                <p className="text-sm leading-7 text-slate/80 md:text-base">{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Let's connect" title="Contact" tint>
          <div className="grid min-w-0 gap-8 rounded-3xl border border-slate/10 bg-slate p-8 text-white md:grid-cols-[1.1fr_0.9fr] md:p-10">
            <div className="min-w-0">
              <h3 className="font-display text-2xl font-semibold">Let us build something reliable together.</h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-white/75">
                I am always up for a conversation about backend systems, tricky bugs, or a new project. Whether you have
                a role in mind or just want to say hello, my inbox is open.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary/90"
                >
                  <MailIcon />
                  Send an email
                </a>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
                >
                  Download Resume
                  <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="min-w-0 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/20 text-accent">
                  <MailIcon />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">Email</span>
                  <span className="block text-sm font-medium break-all">{profile.email}</span>
                </span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <LinkedInIcon />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">LinkedIn</span>
                  <span className="block text-sm font-medium break-all">linkedin.com/in/anubhav-srivastava-b7160b28a</span>
                </span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
                  <GitHubIcon />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">GitHub</span>
                  <span className="block text-sm font-medium break-all">github.com/Anubhav012345</span>
                </span>
              </a>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/20 font-display text-xs font-semibold text-accent">
                  LC
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">LeetCode</span>
                  <span className="block text-sm font-medium break-all">leetcode.com/u/Anubhav_Srivastava13/</span>
                </span>
              </a>
              <a
                href={profile.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2ec866]/20 font-display text-xs font-semibold text-[#74e6a1]">
                  HR
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">HackerRank</span>
                  <span className="block text-sm font-medium break-all">hackerrank.com/profile/Anubhav_2004</span>
                </span>
              </a>
              {/* <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary/30 text-white">
                  <span className="text-sm font-semibold">Ph</span>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-white/60">Phone</span>
                  <span className="block text-sm font-medium break-all">{profile.phone}</span>
                </span>
              </a> */}
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}