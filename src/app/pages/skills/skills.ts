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
      body: "Claude Code, directed from the first idea to a working product: clear rules, a plan, checks. One result is a live recipe app with 65 dishes in two languages.",
      proof: { slug: "cook-book", title: "Cook Book" },
    },
    {
      title: "Automation",
      body: "New show times appear every night, 12 days ahead, with nobody at the keyboard. Old demo data is deleted after 30 days.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Protecting data",
      body: "Sign-in keys that work only once, passwords that are never stored as text, and separate rights for visitors and admins.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Careful front end",
      body: "Hand-written HTML and SCSS, practised on 10+ live brands. This site works on a phone, with a keyboard, in light and dark.",
      proof: { slug: "PixMart_as", title: "Pixmart" },
    },
    {
      title: "Seeing the whole system",
      body: "A website, an API, a database, emails and an admin area that work as one. Two people can never book the same seat.",
      proof: { slug: "harbour-cinema", title: "Harbour Cinema" },
    },
    {
      title: "Ideas from scratch",
      body: "No brief and no client: one file, nothing to install, and a ginger cat in the snow.",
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
