import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../card/card.component';
import { CardRoxoComponent } from '../card-roxo/card-roxo.component';
import { CardButtonComponent } from '../card-button/card-button.component';
import { CardRoxoButtonComponent } from '../card-roxo-button/card-roxo-button.component';
import { CardCancelButtonComponent } from '../card-cancel-button/card-cancel-button.component';
import { MatSliderModule } from '@angular/material/slider'


@NgModule({
  declarations: [
    CardComponent,
    CardRoxoComponent,
    CardButtonComponent,
    CardRoxoButtonComponent,
    CardCancelButtonComponent
  ],
  imports: [
    CommonModule,
    MatSliderModule
  ],
  exports: [ // Deixando explícito que o AppComponent deve usar estes componentes
    CardComponent, // Componete pai
    CardRoxoComponent, // Componente pai
    CardButtonComponent, // Não precisa declarar os componentes que são os filhos, mas se fizer a referencia dele diretamente no app.html, irá dar erro
    CardRoxoButtonComponent // Não precisa declarar os componentes que são os filhos, mas se fizer a referencia dele diretamente no app.html, irá dar erro
  ]
})
export class CardsModule { }
