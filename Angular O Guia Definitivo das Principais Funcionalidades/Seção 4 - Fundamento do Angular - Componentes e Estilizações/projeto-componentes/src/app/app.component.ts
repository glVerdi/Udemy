import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'] // Se colocar mais de uma url, irá ter maior precedencia do que a anterior, posso referenciar de outros componentes
})
export class AppComponent {
  title = 'projeto-components';
}
