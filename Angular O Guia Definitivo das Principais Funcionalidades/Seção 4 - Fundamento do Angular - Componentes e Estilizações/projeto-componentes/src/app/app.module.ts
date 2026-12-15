import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CardComponent } from './card/card.component';
import { CardRoxoComponent } from './card-roxo/card-roxo.component';

@NgModule({
  declarations: [ // Declara os componetes, os pipes
    AppComponent,
    CardComponent,
    CardRoxoComponent
  ],
  imports: [ // Importa os módulos
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
