import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FeEngineerForm } from './components/fe-engineer-form/fe-engineer-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FeEngineerForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('fe-engineer-form');
}
