import { Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, DecimalPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly svoris = signal<number | null>(null);
  protected readonly ugis = signal<number | null>(null);

  protected readonly kmi = computed(() => {
    const svorisKg = this.svoris();
    const ugisCm = this.ugis();

    if (!svorisKg || !ugisCm || svorisKg <= 0 || ugisCm <= 0) {
      return null;
    }

    const ugisM = ugisCm / 100;
    return svorisKg / (ugisM * ugisM);
  });
}
