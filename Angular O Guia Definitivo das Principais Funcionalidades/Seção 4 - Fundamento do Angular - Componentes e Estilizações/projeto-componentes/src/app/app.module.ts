import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CardsModule } from './cards/cards.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [ // Declara os componetes, os pipes
    AppComponent,
  ],
  imports: [ // Importa os módulos
    BrowserModule,
    CardsModule,
    BrowserAnimationsModule // Importando o CardsModule para utilizar os cards em AppComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
