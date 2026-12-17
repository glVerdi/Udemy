import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-card-button',
  templateUrl: './card-button.component.html',
  styleUrls: ['./card-button.component.scss']
})
export class CardButtonComponent {
  @Output() buttonClickerEmmiter = new EventEmitter<boolean>() // Especifico a tipoagem que será enviada quando executar o.emit, a tipagem do valor

  onButtonClick() {
    console.log('onButtonClick')
    this.buttonClickerEmmiter.emit(true) // Emite para o componente pai que houve uma emissão de valor
  }
}
