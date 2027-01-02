import { ViewportScroller } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { RouterOutlet } from "@angular/router";

import { HeaderComponent } from "./core/layout/header/header";
import { FooterComponent } from "./core/layout/footer/footer";
import { ThemeService } from "./core/theme/theme.service";

@Component({
  selector: "hrb-root",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {
  private readonly theme = inject(ThemeService);

  protected readonly watermarkSrc = computed(() =>
    this.theme.mode() === "dark"
      ? "/generated/sailboat-cream-18-700.webp"
      : "/generated/sailboat-ink-12-700.webp",
  );

  constructor() {
    // Links like /projects#cook-book must stop below the fixed header
    // (112px at its tallest, see --hrb-header-height).
    inject(ViewportScroller).setOffset([0, 128]);
  }

  // With <base href="/"> a plain "#main" link would leave the current page
  // for the home page, so move focus here instead.
  protected skipToMain(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
