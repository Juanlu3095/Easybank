import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserValidator } from '../../validators/user.validator';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {
  // https://v20.angular.dev/guide/forms/reactive-forms
  loginForm = new FormGroup({
    // Usercode has always 10 chars and only letters and numbers
    usercode: new FormControl("", UserValidator.validateUsercode()),
    // Password must have at least 8 chars
    password: new FormControl("", Validators.compose([Validators.required, Validators.minLength(8)]))
  })

  submitLogin(){
    if(this.loginForm.valid) {
      console.log(this.loginForm.value)
    }
  }
}
