import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { LogoComponent } from '../../shared/logo/logo';
import { WaveUnderlineComponent } from '../../shared/wave-underline/wave-underline';
import { ViewportService } from '../../core/viewport/viewport.service';

interface Value {
  readonly title: string;
  readonly body: string;
}

@Component({
  selector: 'hrb-about-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LogoComponent, WaveUnderlineComponent],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  protected readonly viewport = inject(ViewportService);

  protected readonly values: readonly Value[] = [
    {
      title: 'Discipline.',
      body: 'Swimming and running taught me to keep going. I work the same way.',
    },
    {
      title: 'Curiosity.',
      body: 'I like learning new things and seeing new places.',
    },
    {
      title: 'Adaptability.',
      body: 'I have changed cities, tools and teams. Challenges don’t scare me. They make me stronger and more experienced.',
    },
  ];
}
