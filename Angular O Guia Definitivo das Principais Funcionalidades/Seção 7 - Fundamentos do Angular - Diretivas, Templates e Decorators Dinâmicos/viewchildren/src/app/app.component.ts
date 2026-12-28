import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit{
  buttonList = [
    'Botão 1',
    'Botão 2',
    'Botão 3'
  ]

  @ViewChildren('meuButton')
    buttonEl!: QueryList<ElementRef<HTMLButtonElement>>

 /*  ngAfterViewInit() {
    console.log(this.buttonEl.toArray())

    const primeiro = this.buttonEl.toArray()[0]

    primeiro.nativeElement.style.backgroundColor = 'blue' // O primeiro item da lista vai receber o backgroundcolor azul
  } */

    ngAfterViewInit() {
      console.log(this.buttonEl)
      this.buttonEl.changes.subscribe((result) => { // O subscribe sempre será executado toda vez que o change emitir algum valor, emitir o valor dele. Toda vez que o changes for executado, ele tras o querrylist atualizado
        console.log(result)
      })
    }

  changeColor(event: Event) {
    console.log(event)

    const btnElement = event.target as HTMLButtonElement

    btnElement.style.background = 'orange'
    btnElement.style.color = 'white'
  }

  resetButtons() {
    this.buttonEl.forEach((btnEl) => {
      btnEl.nativeElement.style.background = ''
      btnEl.nativeElement.style.color = 'black'
    })
  }

  first() {
    /* const primeiro  = this.buttonEl.get(0)// Pegar um item específico pelo array */

   /*  const primeiro = this.buttonEl.find((btnEl) => btnEl.nativeElement.className === 'btn-0') // o find irá retornar o botão de elemento, que tenha a propriedade className com o valor btn-0, sendo o primeiro item  */

   const primeiro = this.buttonEl.toArray()[0]
    console.log(primeiro)
  }

  remove() {
    this.buttonList.shift() // Remove o primeiro elemento do array
  }
}
