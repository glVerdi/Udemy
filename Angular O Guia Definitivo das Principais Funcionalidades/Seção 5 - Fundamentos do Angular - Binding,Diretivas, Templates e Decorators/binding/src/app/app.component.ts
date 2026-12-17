import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  inputText = "Texto Inicial" // Ver qual o tipo em que eles aceitam
  inputType = "text"
  isDisabled = false

  enableInput() {
    this.isDisabled = false
  }

  disableInput() {
    this.isDisabled = true
  }

  setPasswordTypeInput() {
    this.inputType = "password"
  }

  setTextTypeInput() {
    this.inputType = "text"
  }

  logInputText() {
    console.log(this.inputText)
  }

  handleInputKey(event: KeyboardEvent) {
    const currentText = (event.target as HTMLInputElement).value
    console.log(currentText)
  }

  buttonTiltle = 'Título do botão'
  buttonDisable = true

  onButtonClick() {
    this.buttonTiltle = 'Título alterado'
    this.buttonDisable = !this.buttonDisable// Mandarei o valor contrário do valor atual dele - toogle
  }
}
