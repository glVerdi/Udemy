import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  minhaProp = true
  pessoa: any = {
    status: 1,
    name: undefined
  }

  toggleProp() {
    this.minhaProp = !this.minhaProp
  }

  isTruthy() { // Retorna apenas valores verdadeiros
    /* return {}
    return []
    return true
    return 1
    return "teste"
    return "0"
    return "false"
    return this.pessoa.status */
  }

  isFalsy () { // Retorna apenas valores falsos
    /* return false
    return 0
    return ""
    return ''
    return null
    return undefined
    return -0
    return NaN
    retun this.pessoa.name */
    return this.pessoa.endereco?.rua
  }
}
