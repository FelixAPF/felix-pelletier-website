import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { AppComponent } from "./app.component";

it("provides an outlet for the localized pages", () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(AppComponent);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector("router-outlet")).toBeTruthy();
});
