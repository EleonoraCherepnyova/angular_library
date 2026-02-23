import { Component, inject } from "@angular/core";
import { LoaderService } from "../../core/services/loader.service";
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-spinner', 
  templateUrl: './spinner.component.html',
  imports: [ProgressSpinnerModule ]
})
export class SpinnerComponent {

}