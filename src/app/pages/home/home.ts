import { NgTemplateOutlet } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterLink } from "@angular/router";

import { LogoComponent } from "../../shared/logo/logo";
import { WaveUnderlineComponent } from "../../shared/wave-underline/wave-underline";
import {
  featuredProjects,
  projectImageSrc,
  projectImageSrcset,
  projects,
} from "../../data/projects.data";

@Component({
  selector: "hrb-home-page",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, LogoComponent, WaveUnderlineComponent],
  templateUrl: "./home.html",
  styleUrl: "./home.scss",
})
export class HomePage {
  protected readonly featured = featuredProjects;
  protected readonly featuredCount = featuredProjects.length;
  protected readonly totalCount = projects.length;
  protected readonly imageSrc = projectImageSrc;
  protected readonly imageSrcset = projectImageSrcset;
}
