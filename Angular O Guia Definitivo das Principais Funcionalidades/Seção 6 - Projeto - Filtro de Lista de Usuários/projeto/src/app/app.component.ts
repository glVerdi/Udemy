import { UsersList } from './data/users-list';
import { Component, OnInit } from '@angular/core';
import { isWithinInterval } from 'date-fns';
import { IFilterOptions } from 'src/interfaces/filter-options.interface';
import { IUser } from 'src/interfaces/user/user.interface';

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

    this.userListFiltered = this.filterUsersList(filterOptions, this.usersList)
  }

  filterUsersList(filterOptions: IFilterOptions, usersList: IUser[]): IUser[] {
    let filteredList: IUser[] = []

    filteredList = this.filterUsersListByName(filterOptions.name, usersList)
    filteredList = this.filterUsersListByStatus(filterOptions.status, filteredList)
    filteredList = this.filterUsersListByDate(filterOptions.startDate, filterOptions.endDate, filteredList)

    return filteredList
  }

  filterUsersListByDate(startDate: Date | undefined, endDate: Date | undefined, usersList: IUser[]): IUser[] {
    const DATE_NOT_SELECTED = startDate === undefined || endDate === undefined

    if(DATE_NOT_SELECTED) {
      return usersList
    }

    const checkDateInterval = (user: IUser) => isWithinInterval(new Date(user.dataCadastro), {
      start: startDate,
      end: endDate
    })

    const listFiltered = usersList.filter(checkDateInterval)
    return listFiltered
  }

  filterUsersListByStatus(status: boolean | undefined, usersList: IUser[]): IUser[] {
    const STATUS_NOT_SELECTED = status === undefined

    if(STATUS_NOT_SELECTED) {
      return usersList
    }

    const filteredList = usersList.filter((user) => user.ativo === status)
    return filteredList
  }

  filterUsersListByName(name: string | undefined, usersList: IUser[]): IUser[] {
    const NAME_NOT_TYPED = name === undefined

    if (NAME_NOT_TYPED) {
      return usersList
    }

    const filteredList = usersList.filter((user) => user.nome.toLowerCase().includes(name.toLowerCase()))
    return filteredList
  }

}
