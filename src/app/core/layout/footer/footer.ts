import { ChangeDetectionStrategy, Component } from "@angular/core";

import { IconComponent } from "../../icon/icon";
import { LogoComponent } from "../../../shared/logo/logo";

interface SocialLink {
  readonly icon: string;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

@Component({
  selector: "hrb-footer",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, LogoComponent],
  templateUrl: "./footer.html",
  styleUrl: "./footer.scss",
})
export class FooterComponent {
  protected readonly social: readonly SocialLink[] = [
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/asuvora/", external: true },
    { icon: "mail", label: "Email", href: "mailto:anna.svrva@gmail.com", external: false },
    { icon: "github", label: "GitHub", href: "https://github.com/asuvora-dev", external: true },
  ];
  protected readonly currentYear = new Date().getFullYear();
}
