import { UsersList } from './data/users-list';
import { Component, OnInit } from '@angular/core';
import { IUser } from 'src/interfaces/user/user.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  UsersList: IUser[] = []
  userSelected: IUser = {} as IUser
  showUserDetails: boolean = false

  ngOnInit() {
    setTimeout(() => {
      this.UsersList = UsersList
    }, 3000)
  }

  onUserSelected(user: IUser) {
    this.userSelected = user
    this.showUserDetails = true
  }
}
