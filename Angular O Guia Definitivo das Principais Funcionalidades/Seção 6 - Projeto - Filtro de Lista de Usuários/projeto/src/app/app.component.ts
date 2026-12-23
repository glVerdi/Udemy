import { UsersList } from './data/users-list';
import { Component, OnInit } from '@angular/core';
import { IFilterOptions } from 'src/interfaces/filter-options.interface';
import { IUser } from 'src/interfaces/user/user.interface';
import { filterUsersList } from './utils/filter.users.list';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  usersList: IUser[] = []
  userListFiltered: IUser[] = []
  userSelected: IUser = {} as IUser
  showUserDetails: boolean = false

  ngOnInit() {
    setTimeout(() => {
      this.usersList = UsersList
      this.userListFiltered = this.usersList
    }, 1)
  }

  onUserSelected(user: IUser) {
    this.userSelected = user
    this.showUserDetails = true
  }

  onFilter(filterOptions: IFilterOptions) {
    console.log(filterOptions)

    this.userListFiltered = filterUsersList(filterOptions, this.usersList)
  }
}
