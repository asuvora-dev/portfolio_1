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
      body: 'Regular swimming and running taught me to be consistent, and I work the same way.',
    },
    {
      title: 'Curiosity.',
      body: 'I like to find out what new tools can do, and I try them in real products.',
    },
    {
      title: 'Adaptability.',
      body: 'Challenges don’t scare me. They make me stronger and more experienced.',
    },
  ];
}
