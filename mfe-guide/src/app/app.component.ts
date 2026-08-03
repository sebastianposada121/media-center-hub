import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgramGuideComponent } from './components/program-guide/program-guide.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ProgramGuideComponent],
  template: `<app-program-guide></app-program-guide>`,
})
export class AppComponent {}
