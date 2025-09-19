import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  private readonly users: any[];

  constructor() {
    this.users = require('../data/users.json');
  }

  getFilteredUsers() {
    return { users: this.users.filter((u) => u.age > 18) };
  }
}
