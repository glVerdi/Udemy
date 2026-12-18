import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  personSelectedIndex: number | undefined
  listPeople = [
    {name: 'Gabriel Verdi', age: 25},
    {name: 'Fulano da Silva', age: 35},
    {name: 'Jorginho Carvalho', age: 55},
    {name: 'Joãozinho da Silva', age: 18},
  ];

  selectPerson(index: number) {
    this.personSelectedIndex = index
  }
}
