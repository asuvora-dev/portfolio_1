// Project data — feeds project cards on /projects (full grid) and the
// home page (curated subset). `image.file` names an original in
// public/images/; scripts/build-images.mjs turns it into the WebP copies
// the pages load.

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly stack: readonly string[];
  readonly tag: string; // short category label shown on cards (e.g. "React", "Landing")
  readonly year: string; // year label shown next to the title
  /** Leave out when the project is no longer hosted anywhere. */
  readonly demoUrl?: string;
  readonly sourceUrl?: string;
  /** Shown instead of links when nothing is online yet. */
  readonly note?: string;
  readonly image: {
    readonly file: string;
    readonly alt: string;
    /** Pixel size of the original, so the browser can reserve the space. */
    readonly width: number;
    readonly height: number;
  };
}

export const projects: readonly Project[] = [
  {
    slug: 'cook-book',
    title: 'Cook Book',
    description:
      'A recipe app for the phone: 65 dishes in English and Ukrainian, a servings scaler, and a cooking mode with timers that works offline.',
    stack: ['Astro', 'TypeScript', 'PWA'],
    tag: 'Web app',
    year: '2026',
    demoUrl: 'https://harbour-cook-book.netlify.app',
    image: {
      file: 'app_cook-book.jpg',
      alt: 'Cook Book: recipe cards sorted by category',
      width: 1920,
      height: 1200,
    },
  },
  {
    slug: 'harbour-cinema',
    title: 'Harbour Cinema',
    description:
      'A demo site for an invented cinema in Larnaca: films, show times, seat choice and a demo payment, in English and Greek.',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL'],
    tag: 'Full stack',
    year: '2026',
    note: 'Not online yet. Film images: TMDB.',
    image: {
      file: 'app_harbour-cinema.jpg',
      alt: 'Harbour Cinema: home page with a film strip and the next show',
      width: 1920,
      height: 1200,
    },
  },
  {
    slug: 'snow-day',
    title: 'Snow Day',
    description:
      'A calm winter game for the browser. Roll snowballs, build a snowman and play with a ginger cat.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    tag: 'Game',
    year: '2026',
    demoUrl: 'https://harbour-snow-day.netlify.app',
    image: {
      file: 'app_snow-day.jpg',
      alt: 'Snow Day: a snowman and a ginger cat in the snow',
      width: 1920,
      height: 1200,
    },
  },
  {
    slug: 'binabox_as',
    title: 'Binabox Website',
    description:
      'Multi-page landing for an NFT marketplace concept — roadmap, team, FAQ. Semantic HTML, custom CSS.',
    stack: ['HTML', 'CSS'],
    tag: 'Website',
    year: '2024',
    demoUrl: 'https://asuvora-dev.github.io/binabox_as/index.html',
    image: {
      file: 'app_binabox.png',
      alt: 'Binabox',
      width: 1200,
      height: 801,
    },
  },
  {
    slug: 'PixMart_as',
    title: 'Pixmart Website',
    description:
      'Landing for a digital-asset marketplace — category grids, pricing tiers, testimonials. Semantic HTML, hand-written CSS.',
    stack: ['HTML', 'CSS'],
    tag: 'Website',
    year: '2024',
    demoUrl: 'https://asuvora-dev.github.io/PixMart_as/index.html',
    image: {
      file: 'app_pixmart.png',
      alt: 'Pixmart',
      width: 1200,
      height: 801,
    },
  },
  {
    slug: 'react-weather-app',
    title: 'React Weather',
    description: 'A weather app from my first React steps: search any city and see the week ahead.',
    stack: ['HTML', 'CSS', 'React'],
    tag: 'React',
    year: '2022',
    demoUrl: 'https://harbour-weather-project.netlify.app/',
    image: {
      file: 'app_react-weather.png',
      alt: 'React weather app screenshot',
      width: 1344,
      height: 930,
    },
  },
];

// Home page shows the first N projects in the same order as the
// /projects grid, so the "Recent work" preview stays in sync with the
// top of the full list.
export const FEATURED_PROJECT_COUNT = 4;

export const featuredProjects: readonly Project[] = projects.slice(
  0,
  FEATURED_PROJECT_COUNT,
);

export const projectImageSrc = (project: Project, width: 480 | 960): string =>
  `/generated/${project.image.file.replace(/\.[^.]+$/, '')}-${width}.webp`;

export const projectImageSrcset = (project: Project): string =>
  `${projectImageSrc(project, 480)} 480w, ${projectImageSrc(project, 960)} 960w`;

/** "2022 — 24": first and latest project year, so the label can't go stale. */
export const projectYears = ((): string => {
  const years = projects.map((project) => Number(project.year));
  return `${Math.min(...years)} — ${String(Math.max(...years)).slice(-2)}`;
})();
