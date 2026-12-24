import { Component, ElementRef, viewChild, ViewChild } from '@angular/core';
import { FilhoComponent } from './filho/filho.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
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
}
