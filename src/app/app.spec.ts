import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { App } from './app';
import { routes } from './app.routes';
import { projects, projectYears } from './data/projects.data';

describe('App', () => {
  beforeEach(async () => {
    // jsdom has no matchMedia; the theme and viewport services need it.
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {} }));
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('keeps the main navigation available to screen readers', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const nav = (fixture.nativeElement as HTMLElement).querySelector('nav');
    expect(nav?.textContent).toContain('Projects');
    expect(nav?.closest('[aria-hidden="true"]')).toBeNull();
  });

  it.each([
    ['/', 'ideas'],
    ['/about', 'I design web products'],
    ['/skills', 'real work'],
    ['/projects', 'made'],
    ['/cv', 'Anna Suvorova'],
    ['/contact', 'crossing'],
  ])('renders %s with one h1', async (url, text) => {
    const harness = await RouterTestingHarness.create(url);
    const headings = harness.routeNativeElement!.querySelectorAll('h1');
    expect(headings.length).toBe(1);
    expect(headings[0].textContent).toContain(text);
  });
});

describe('project data', () => {
  it('gives every project a note or a link that does not point back at this site', () => {
    for (const project of projects) {
      const url = project.demoUrl ?? project.sourceUrl;
      expect(url ?? project.note, project.title).toBeTruthy();
      expect(url ?? '').not.toContain('//harbourproject-portfolio.netlify.app');
    }
  });

  it('labels the years from the data', () => {
    expect(projectYears).toMatch(/^\d{4} — \d{2}$/);
  });
});
