import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonValidator } from '../../validators/common.validator';
import { UserValidator } from '../../validators/user.validator';

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule],
  templateUrl: './register-form.html',
  styleUrl: './register-form.css',
})
export class RegisterForm {
  // https://v20.angular.dev/guide/forms/reactive-forms#using-the-formbuilder-service-to-generate-controls
  // https://stackoverflow.com/questions/56015702/angular-form-builder-vs-form-control-and-form-group
  // https://medium.com/@bbcpatra/angular-formbuilder-5c7be3033863
  private formBuilder = inject(FormBuilder);

  registerForm = this.formBuilder.group({
    name: ["", Validators.compose([Validators.required, CommonValidator.validateStrictString()])],
    surname: ["", Validators.compose([Validators.required, CommonValidator.validateStrictString()])],
    dni: ["", UserValidator.validateDni()],
    email: ["", Validators.compose([Validators.required, Validators.email])],
    phone: ["", Validators.compose([Validators.required, UserValidator.validatePhone()])],
    password: ["", Validators.required],
    repeat_password: ["", Validators.compose([Validators.required, UserValidator.validateRepeatPassword()])]
  })

  submitRegister(){
    if(this.registerForm.valid){
      console.log(this.registerForm.value)
    }
  }
}
