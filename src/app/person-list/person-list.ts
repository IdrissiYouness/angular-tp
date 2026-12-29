import { Component } from '@angular/core';
import { Person } from '../person/person';

interface PersonRecord {
  name: string;
  email: string;
  age: number;
}

@Component({
  imports: [Person],
  selector: 'app-person-list',
  templateUrl: './person-list.html',
  styleUrl: './person-list.css',
})
export class PersonList {
  persons: PersonRecord[] = [
    { name: 'soufian', email: 'soufian@mail.com', age: 23 },
    { name: 'driss', email: 'driss@mail.com', age: 24 },
    { name: 'yassine', email: 'yassine@mail.com', age: 22 },
  ];
}
