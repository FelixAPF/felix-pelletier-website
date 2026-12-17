import { Component, Input } from "@angular/core";
import { plans } from "../../plans";

@Component({
  selector: "app-services",
  templateUrl: "./services.component.html",
})
export class ServicesComponent {
  @Input() en = false;
  @Input() full = false;
  @Input() home = "/";
  plans = plans;
  money(amount: number) {
    return this.en ? "$" + amount : amount + " $";
  }
}
