import { Component, inject } from "@angular/core";
import { DOCUMENT } from "@angular/common";
import { ActivatedRoute } from "@angular/router";
import { Meta, Title } from "@angular/platform-browser";
import { ContactComponent } from "../contact/contact.component";
import { ServicesComponent } from "../services/services.component";
import { plans } from "../../plans";

const origin = "https://fp-web.ca";

@Component({
  selector: "app-main",
  imports: [ContactComponent, ServicesComponent],
  templateUrl: "./main.component.html",
})
export class MainComponent {
  private route = inject(ActivatedRoute).snapshot;
  en: boolean = this.route.data["en"];
  page: string = this.route.data["page"];
  home = this.en ? "/en/" : "/";
  path = this.page ? this.page + "/" : "";
  other = (this.en ? "/" : "/en/") + this.path;
  routePlan = this.route.queryParamMap.get("plan") || "";
  starter = plans[0];
  get languageLink() {
    return (
      this.other +
      (plans.some((p) => p.id === this.routePlan)
        ? "?plan=" + this.routePlan
        : "")
    );
  }
  menu = false;
  closeMenu(): void {
    this.menu = false;
  }
  toggleMenu(): void {
    this.menu = !this.menu;
  }
  year = new Date().getFullYear();

  constructor() {
    const doc = inject(DOCUMENT);
    const meta = inject(Meta);
    const locale = this.en ? "en-CA" : "fr-CA";
    const url = origin + this.home + this.path;
    const [title, description] =
      this.page === "contact"
        ? this.en
          ? [
              "Request a website quote",
              "Tell Félix Pelletier about your website or web app. Request a quote by email, phone or the project form.",
            ]
          : [
              "Demande de soumission web",
              "Parlez à Félix Pelletier de votre site ou application web. Demandez une soumission par courriel, par téléphone ou en ligne.",
            ]
        : this.page === "services"
          ? this.en
            ? [
                "Website pricing & development services",
                "Compare one-page sites, small business websites and custom web apps. See what’s included and what to budget in Canadian dollars.",
              ]
            : [
                "Tarifs de création de sites web et services",
                "Comparez les prix et les inclusions pour un site d’une page, un site vitrine ou une application web sur mesure. Tarifs en dollars canadiens.",
              ]
          : this.en
            ? [
                "Freelance web developer for small businesses",
                `Félix Pelletier builds websites for small businesses in Québec. From $${this.starter.price} CAD plus $${this.starter.monthly}/month including hosting, maintenance and a domain.`,
              ]
            : [
                "Création de sites web pour PME au Québec",
                `Félix Pelletier, développeur web indépendant pour les PME du Québec. Sites dès ${this.starter.price} $ plus ${this.starter.monthly} $/mois avec hébergement, maintenance et domaine.`,
              ];

    doc.documentElement.lang = locale;
    inject(Title).setTitle(title + " | FP Web");
    meta.updateTag({ name: "description", content: description });
    for (const [key, content] of Object.entries({
      title,
      description,
      url,
      type: "website",
      site_name: "FP Web",
      locale: locale.replace("-", "_"),
    }))
      meta.updateTag({ property: "og:" + key, content });

    const links = {
      canonical: url,
      "fr-CA": origin + "/" + this.path,
      "en-CA": origin + "/en/" + this.path,
      "x-default": origin + "/" + this.path,
    };
    for (const [lang, href] of Object.entries(links)) {
      const selector =
        lang === "canonical"
          ? 'link[rel="canonical"]'
          : 'link[hreflang="' + lang + '"]';
      const link =
        doc.querySelector<HTMLLinkElement>(selector) ??
        doc.createElement("link");
      link.rel = lang === "canonical" ? "canonical" : "alternate";
      if (link.rel === "alternate") link.hreflang = lang;
      link.href = href;
      if (!link.parentNode) doc.head.appendChild(link);
    }
  }
}
