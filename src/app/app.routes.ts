import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    loadComponent: () => import("./pages/home/home").then((m) => m.HomePage),
    title: "Web development profile",
  },
  {
    path: "about",
    loadComponent: () => import("./pages/about/about").then((m) => m.AboutPage),
    title: "About — Web development profile",
  },
  {
    path: "skills",
    loadComponent: () => import("./pages/skills/skills").then((m) => m.SkillsPage),
    title: "Skills — Web development profile",
  },
  {
    path: "projects",
    loadComponent: () => import("./pages/projects/projects").then((m) => m.ProjectsPage),
    title: "Projects — Web development profile",
  },
  {
    path: "cv",
    loadComponent: () => import("./pages/cv/cv").then((m) => m.CvPage),
    title: "CV — Web development profile",
  },
  {
    path: "contact",
    loadComponent: () => import("./pages/contact/contact").then((m) => m.ContactPage),
    title: "Contact — Web development profile",
  },
  { path: "**", redirectTo: "" },
];
