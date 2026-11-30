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
    usercode: new FormControl("", this.usercodeValidator()),
    // Password must have at least 8 chars
    password: new FormControl("", Validators.compose([Validators.required, Validators.minLength(8)]))
  })

  // It is only needed for login
  // https://v20.angular.dev/guide/forms/form-validation#validating-input-in-reactive-forms
  // https://stackoverflow.com/questions/64259647/validate-special-characters-in-angular
  // https://www.geeksforgeeks.org/angular-js/how-to-perform-custom-validation-in-angular-forms/
  /**
   * It validates usercode input in form.
   * @returns Null if is valid. A js object with errors in case input is not valid.
   */
  usercodeValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const validChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz0123456789";

      // Usercode must have 10 characters
      if(control.value.length !== 10){
        return {"usercode": "Usercode must have 10 characters."};
      }

      // If any char in control value is not included in validChars, it is not valid value
      for (let i=0; i < control.value.length; i++){
        if(!validChars.includes(control.value.charAt(i))){
          return {"usercode": "Usercode must have only letters and number and no other characters."}};
        }
      
      // When control.value is valid
      return null;
    }
  }

  submitLogin(){
    if(this.loginForm.valid) {
      console.log(this.loginForm.value)
    }
  }

}
