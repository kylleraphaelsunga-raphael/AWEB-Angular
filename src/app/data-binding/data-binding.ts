
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  pageTitle = 'Angular Data Binding';

  skillName = 'Angular';
  skillLevel = 70;

  visitorName = '';
  visitorMessage = '';

  increase() {
    if (this.skillLevel < 100) {
      this.skillLevel++;
    }
  }

  decrease() {
    if (this.skillLevel > 0) {
      this.skillLevel--;
    }
  }
}
