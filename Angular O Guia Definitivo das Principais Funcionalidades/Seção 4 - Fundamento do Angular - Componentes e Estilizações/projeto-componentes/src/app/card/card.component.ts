import { Component, ViewEncapsulation, Input } from '@angular/core';

@Component({ //Trata a classe como um componente
  selector: 'app-card', // Nome do componente quando referenciar ele no html
  templateUrl: './card.component.html', // Aponta para o html do componente quando referenciar o seletor dentro de algum outro componente
  styleUrls: ['./card.component.scss'], // Os estilos que serão aplicados aos elementos do html desse componente, fica isolado a apenas ao CardComponent
  // encapsulation: ViewEncapsulation.None // Remove a encapsulação desse componente, não utilizar
})
export class CardComponent {
  // Podemos colocar lógicas, criar propriedades, métodos, entre outros
/*   tipo = 'Simples'
  preco = 100

  getFullPrice() { // Método que irá retornar uma string
    return 'R$' + this.preco  + ',00/Mês' // Acessa a propriedade da classe preco
  } */
/*  plano = { // Propriedade que será um objeto, que terá outras propriedades
  infos: { // Propriedade que será um objeto, que terá outra propriedades
    tipo: 'Simples',
    preco: 100,
  }
 } */

  // Receber valores de fora
  @Input() planType: string = ''
  @Input({required: true}) planPrice: number = 0 // input obrigatória, por causa do required

  buttonClicked(valueEmmited: boolean) {
    console.log('BUTTONcLICKED', valueEmmited)
  }
}
