import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RegisterForm } from '../../components/forms/form-views/register-form/register-form';

@Component({
  selector: 'app-register',
  imports: [RouterLink, RegisterForm],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

}
