import { Component } from '@angular/core';

@Component({ //Trata a classe como um componente
  selector: 'app-card', // Nome do componente quando referenciar ele no html
  templateUrl: './card.component.html', // Aponta para o html do componente quando referenciar o seletor dentro de algum outro componente
  styleUrls: ['./card.component.scss'] // Os estilos que serão aplicados aos elementos do html desse componente, fica isolado a apenas ao CardComponent
})
export class CardComponent {

}
