import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FooModule} from './foo/foo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('standalone-migration-bug');
}
