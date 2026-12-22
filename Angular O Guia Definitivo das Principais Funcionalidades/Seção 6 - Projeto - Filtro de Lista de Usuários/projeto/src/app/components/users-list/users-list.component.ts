import { Component, EventEmitter, Output, Input } from '@angular/core';
import { UsersList } from 'src/app/data/users-list';
import { IUser } from 'src/interfaces/user/user.interface';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent {
  displayedColumns: string[] = ['name', 'date', 'status']
  @Input({required: true }) usersList: IUser[] = []

  @Output('userSelected') userSelectEmitt = new EventEmitter<IUser>()

  onUserSelected(user: IUser) {
    console.log('user', user)
    this.userSelectEmitt.emit(user)
  }
}
