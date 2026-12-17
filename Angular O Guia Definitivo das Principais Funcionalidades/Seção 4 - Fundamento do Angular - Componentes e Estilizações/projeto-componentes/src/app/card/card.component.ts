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
  @Input({required: true}) planPrice: number = 0 // input obrigatória, por causa do required

  private _planType:string ='' // Propriedade que irá guardar o valor que será passado via input, o valor mais atual e ninguem de fora pode acessar

  @Input() set planType(value: string) { // Propriedade que será externalizada, vai receber o valor via input. Toda vez que o valor do cardPlanType mudar e passa o valor mais atualizado
    this._planType = value.toUpperCase()
  }

  get planType(): string { // Retorna o valor que será alocado em upperCase, vai ser alocado quando chamar o planType
    return this._planType
  }

  buttonClicked(valueEmmited: boolean) {
    console.log('BUTTONcLICKED', valueEmmited)
    console.log('planType', this.planType) // Pegando o valor
    // this.planType = 'teste' // Executando o set
  }
}
