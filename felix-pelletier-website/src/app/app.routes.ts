import { Routes } from "@angular/router";
import { MainComponent } from "./pages/main/main.component";

export const routes: Routes = ["", "services", "contact"].flatMap((page) =>
  [false, true].map((en) => ({
    path: [en ? "en" : "", page].filter(Boolean).join("/"),
    component: MainComponent,
    pathMatch: "full" as const,
    data: { en, page },
  })),
);
