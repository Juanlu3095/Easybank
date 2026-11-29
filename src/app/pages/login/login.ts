import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  // https://v20.angular.dev/guide/forms/reactive-forms
  loginForm = new FormGroup({
    // Usercode has always 10 chars and only letters and numbers
    usercode: new FormControl("", Validators.compose([Validators.required, this.validateUsercode()])),
    // Password must have at least 8 chars
    password: new FormControl("", Validators.compose([Validators.required, Validators.minLength(8)]))
  })

  // It is only needed for login
  // https://v20.angular.dev/guide/forms/form-validation#validating-input-in-reactive-forms
  // https://www.geeksforgeeks.org/angular-js/how-to-perform-custom-validation-in-angular-forms/
  validateUsercode(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const validChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz0123456789";

      // Usercode must have 10 characters
      if(control.value.length !== 10){
        return {"usercode": {value: "Usercode must have 10 characters."}};
      }

      // If any char in control value is not included in validChars, it is not valid value
      for (let i=0; i < control.value.length; i++){
        if(!validChars.includes(control.value.charAt(i))){
          return {"usercode": {value: "Usercode must have only letters and number and no other characters."}};
        }
      }

      // When control.value is valid
      return null;
    }
  }

  submitLogin(){
    console.log(this.loginForm.value)
  }

}
