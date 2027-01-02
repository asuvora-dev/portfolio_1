import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { WaveUnderlineComponent } from "../../shared/wave-underline/wave-underline";

interface Skill {
  readonly title: string;
  readonly body: string;
  /** The project that proves the skill; `slug` comes from projects.data.ts. */
  readonly proof: { readonly slug: string; readonly title: string };
}

@Component({
  selector: "hrb-skills-page",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, WaveUnderlineComponent],
  templateUrl: "./skills.html",
  styleUrl: "./skills.scss",
})
export class SkillsPage {
  protected readonly skills: readonly Skill[] = [
    {
      title: "Building with AI",
      body: "I design and plan the product, direct Claude Code step by step and check the result. Cook Book was built this way and is online with 65 dishes in two languages.",
      proof: { slug: "cook-book", title: "Cook Book" },
    },
    {
      title: "Project governance",
      body: "The design and code rules are written down, and so are the decisions and the reasons for them. AI works within these rules, and nothing goes live until I approve it.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "System architecture",
      body: "A website, an API, a database, emails and an admin area work together as one product. The database makes sure two people can’t book the same seat.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Automation",
      body: "New show times are added every night, 12 days ahead. Demo data is deleted after 30 days.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Protecting data",
      body: "Passwords are never stored as plain text, sign-in keys work only once, and visitors and admins have separate rights.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Front-end development",
      body: "I have written HTML and SCSS by hand for more than 10 live brands. This site works on a phone, with a keyboard, and in light and dark mode.",
      proof: { slug: "PixMart_as", title: "Pixmart" },
    },
    {
      title: "Creativity",
      body: "Snow Day started as an idea in my head. I turned it into a simple, cute winter game where you build a snowman and play with a ginger cat.",
      proof: { slug: "snow-day", title: "Snow Day" },
    },
  ];

  protected readonly tools: readonly string[] = [
    "Claude Code",
    "HTML",
    "CSS / SCSS",
    "TypeScript",
    "Angular",
    "React",
    "Next.js",
    "Astro",
    "NestJS",
    "PostgreSQL",
  ];
}
