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
    description: 'Same brief, rebuilt with hooks and components.',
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
  {
    slug: 'vanilla-weather-app',
    title: 'Vanilla Weather',
    description: 'Async APIs, accessible inputs, gentle error states.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    tag: 'JS App',
    year: '2022',
    demoUrl: 'https://harbourproject-weather.netlify.app/',
    image: {
      file: 'app_weather-responsive.png',
      alt: 'Vanilla weather app screenshot',
      width: 1408,
      height: 764,
    },
  },
  {
    slug: 'dictionary-app',
    title: 'Dictionary',
    description: 'Word, phonetics, photos. A study in loading states.',
    stack: ['HTML', 'CSS', 'React'],
    tag: 'React · API',
    year: '2022',
    demoUrl: 'https://harbour-project-dictionaryapp.netlify.app/',
    image: {
      file: 'app_dictionary.png',
      alt: 'Dictionary app screenshot',
      width: 1236,
      height: 1372,
    },
  },
  {
    slug: 'groceries-list-app',
    title: 'Groceries List',
    description: 'A focused state-management exercise.',
    stack: ['HTML', 'CSS', 'React'],
    tag: 'React',
    year: '2023',
    demoUrl: 'https://harbourproject-groceries-list.netlify.app/',
    image: {
      file: 'app_groceries-list.png',
      alt: 'Groceries list app screenshot',
      width: 1004,
      height: 1356,
    },
  },
  {
    slug: 'responsive-portfolio',
    title: 'Responsive Portfolio',
    description: 'A static site built with HTML, CSS, and Bootstrap.',
    stack: ['HTML', 'CSS', 'Bootstrap'],
    tag: 'Landing',
    year: '2023',
    // The old demo address now serves this Angular site, so link the last
    // commit of the Bootstrap version instead.
    sourceUrl: 'https://github.com/asuvora-dev/portfolio_1/tree/129cf0a',
    image: {
      file: 'app_responsive-portfolio.png',
      alt: 'Responsive portfolio website screenshot',
      width: 1260,
      height: 788,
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
