import { Component, model } from '@angular/core';
import { UserForm } from '../user-form/user-form';

@Component({
  imports: [UserForm],
  selector: 'app-aside',
  templateUrl: './aside.html',
  styleUrl: './aside.css',
})
export class Aside {
  name = model('');
}
