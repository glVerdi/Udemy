import { black } from './../../node_modules/@colors/colors/index.d';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  fontSize: number = 15
  textColor: 'black' | 'orange' = 'black'
  buttonText: 'Preto' | 'Laranja' = 'Laranja'
  styleString: string = 'font-size: 15px; color: black'

  increaseFontSize() {
    this.fontSize += 5
    this.styleString = `font-size: ${this.fontSize}px; color: ${this.textColor};`
  }
  toggleFontColor() {
    if(this.textColor === 'black') {
      this.textColor = 'orange'
      this.buttonText = 'Preto'
    } else {
      this.textColor = 'black'
      this.buttonText = 'Laranja'
    }
    this.styleString = `font-size: ${this.fontSize}px; color: ${this.textColor};`
  }
}
