import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FocusSecondInputDirective } from '../../../diretivas/src/app/directives/focus-second-input.directive';

@NgModule({
  declarations: [
    AppComponent,
    FocusSecondInputDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
