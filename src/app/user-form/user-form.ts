import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-user-form',
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  email = signal('');
  name = model('');
}
