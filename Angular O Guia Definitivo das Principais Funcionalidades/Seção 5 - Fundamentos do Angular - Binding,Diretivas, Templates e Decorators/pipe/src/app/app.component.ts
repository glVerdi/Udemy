import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  pessoa = {name: 'Gabriel', status: 1}
  pessoa2 = {name: 'Felipe', status: 2}
  pessoa3 = {name: 'Lorenzo', status: 3}
}
