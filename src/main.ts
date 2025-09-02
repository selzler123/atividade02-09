import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Listanomes } from './app/listanomes/listanomes';
import { ListaNumeros } from './app/lista-numeros/lista-numeros';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Listanomes, ListaNumeros],
  template: `
    <app-listanomes></app-listanomes>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
