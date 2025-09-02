import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-lista-numeros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-numeros.html',
  styleUrl: './lista-numeros.css'
})
export class ListaNumeros {

  novoNumero: number | null = null;

  listaNumeros: Number[] = [];

  adicionarNumero(){

    if(this.()){

      this.listaNumeros.push(this.novoNumero);
      this.novoNumero = Number || Number = 0;
    }
  }

  removerNumero(index: number){
    this.listaNumeros.splice(index, 1);
}
