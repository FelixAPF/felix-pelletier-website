import { Component, Input } from "@angular/core";
import { plans } from "../../plans";

@Component({
  selector: "app-contact",
  templateUrl: "./contact.component.html",
})
export class ContactComponent {
  @Input() en = false;
  @Input() plan = "";
  plans = plans;
  email = "felix.pelletierf@hotmail.com";
  status: "idle" | "sending" | "sent" | "error" = "idle";

  async submit(event: Event, form: HTMLFormElement) {
    event.preventDefault();
    if (this.status === "sending") return;
    this.status = "sending";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error();
      this.status = "sent";
      form.reset();
    } catch {
      this.status = "error";
    }
  }
}
