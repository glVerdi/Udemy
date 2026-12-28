import { AfterViewInit, Component, ElementRef, OnInit, viewChild, ViewChild } from '@angular/core';
import { FilhoComponent } from './filho/filho.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('meuInput') meuInputEl!: ElementRef<HTMLInputElement> /* A propriedade não estará undefined no momento que usar ela  */
  @ViewChild('minhaDiv') minhaDivEl!: ElementRef<HTMLDivElement>

  updateInputText() {
    this.meuInputEl.nativeElement.value = 'Texto Atualizado!'
  }

  focus() {
    this.meuInputEl.nativeElement.focus()
  }

  updateDivContent(){
    this.minhaDivEl.nativeElement.textContent = 'Conteúdo Atualizado'
  }

  @ViewChild('filhoComp') filhoCompRef!: FilhoComponent

  hello() {
    this.filhoCompRef.dizerOi()
    this.filhoCompRef.message = 'Eu disse "Oi"!'
  }

  constructor() { /* Carrega por primeiro */
    console.log('constructor')
  }

  ngOnInit()  { /* Carrega no processo de carregamento desse componente. Carrega por segundo */
    console.log('ngOnInit', this.meuInputEl)
  }

  ngAfterViewInit() { /* Carrega por último */
    console.log('ngAfterViewInit', this.meuInputEl)
    this.meuInputEl.nativeElement.focus()
  }
}
