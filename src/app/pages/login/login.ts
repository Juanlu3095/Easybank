import { Component } from '@angular/core';
import { LoginForm } from '../../components/forms/form-views/login-form/login-form';

@Component({
  selector: 'app-login',
  imports: [LoginForm],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
