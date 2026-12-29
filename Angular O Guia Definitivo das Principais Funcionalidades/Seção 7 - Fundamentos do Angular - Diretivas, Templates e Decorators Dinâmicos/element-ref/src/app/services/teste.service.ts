import { ElementRef, Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class TesteService {
/*   constructor(private _elRef: ElementRef){} */

  create(elRef: ElementRef) {
    const novaDiv = document.createElement('div')

    novaDiv.textContent = 'Sou a nova div'
    novaDiv.classList.add('bg-red')

    elRef.nativeElement.appendChild(novaDiv)
  }
}
