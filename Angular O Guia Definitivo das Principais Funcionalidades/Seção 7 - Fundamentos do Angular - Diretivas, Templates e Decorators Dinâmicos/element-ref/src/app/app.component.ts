import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit{
  @ViewChild('minhaDiv') divEl!: ElementRef<HTMLDivElement>

  constructor(private readonly _ElRef: ElementRef) { /* A propriedade _ElRef irá ter a referencia direta de todo template componente html*/

  }

  ngOnInit(){
/*     console.log(this._ElRef)
    const divEl = this._ElRef.nativeElement.querySelector('#minha-outra-div') as HTMLDivElement

    divEl.textContent = 'Sou a outra div'
    divEl.style.backgroundColor = 'blue'
    divEl.style.color = 'white'

    divEl.addEventListener('click', () => {
      console.log('Cliquei na div')
    })

    console.log(divEl) */
  }

  ngAfterViewInit() {
/*     this.divEl.nativeElement.style.backgroundColor = 'orange'
    this.divEl.nativeElement.textContent = 'Sou uma div!'
    this.divEl.nativeElement.classList.add('minha-classe') */
  }

  createElement() {
/*     const novaDiv = document.createElement('div')  Essa div tem contexto global e não específico desse AppComponent
    novaDiv.textContent = 'Sou a nova div'
    novaDiv.classList.add('bg-red')
    this._ElRef.nativeElement.appendChild(novaDiv) */
  }
}
