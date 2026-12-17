import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { routes } from "../../app.routes";

describe("Localized website", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it("closes the mobile menu without cancelling native navigation", async () => {
    const harness = await RouterTestingHarness.create("/en");
    const root = harness.routeNativeElement!;
    root.querySelector<HTMLButtonElement>(".toggle")!.click();
    harness.detectChanges();
    const nav = root.querySelector("nav")!;
    expect(nav.classList.contains("open")).toBeTrue();
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    nav.dispatchEvent(click);
    harness.detectChanges();
    expect(click.defaultPrevented).toBeFalse();
    expect(nav.classList.contains("open")).toBeFalse();
  });
  it("shows three offers and links to the selected package", async () => {
    const harness = await RouterTestingHarness.create("/en");
    const offers = harness.routeNativeElement!.querySelectorAll("article");
    expect(offers.length).toBe(3);
    expect(offers[1].querySelector("a")!.getAttribute("href")).toBe(
      "/en/contact/?plan=business",
    );
  });

  it("keeps the package when changing languages", async () => {
    const harness = await RouterTestingHarness.create("/contact?plan=solo");
    expect(harness.routeNativeElement!.querySelector("select")!.value).toBe(
      "solo",
    );
    expect(
      harness.routeNativeElement!.querySelector(".lang")!.getAttribute("href"),
    ).toBe("/en/contact/?plan=solo");
  });
});
