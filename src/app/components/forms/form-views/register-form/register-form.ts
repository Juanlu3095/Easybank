import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonValidator } from '../../validators/common.validator';
import { UserValidator } from '../../validators/user.validator';
import { RegisterData } from '../../../../contracts/forms/register-data';
import { AuthService } from '../../../../services/api/auth.service';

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
  private formBuilder = inject(NonNullableFormBuilder); // Same as FormBuilder but all controls are non-nullable
  private authService = inject(AuthService);
  private awaitingResponse = signal(false);

  // formBuilder.group deprecated: https://stackoverflow.com/questions/65155217/formbuilder-group-is-deprecated
  registerForm = this.formBuilder.group({
    // Need to wrap validators in {} to make submitRegister to not throw error because TS thinks this control can be null
    name: ["", {validators: [Validators.required, CommonValidator.validateStrictString()]}],
    surname: ["", {validators: [Validators.required, CommonValidator.validateStrictString()]}],
    dni: ["", {validators: [UserValidator.validateDni()]}],
    email: ["", {validators: [Validators.required, Validators.email]}],
    phone: ["", {validators: [Validators.required, UserValidator.validatePhone()]}],
    password: [""],
    repeat_password: [""]
  }, {validators: UserValidator.validateRepeatPassword})

  // NonNullableForm: 
  // https://medium.com/ableneo/typed-form-groups-in-angular-do-controls-in-groups-preserve-types-79bbaea5d22d
  // https://blog.ninja-squad.com/2022/04/21/strictly-typed-forms-angular
  submitRegister(){
    if(this.registerForm.valid){
      // It allows to open modal to indicate we are awaiting a response from API.
      this.awaitingResponse.set(true);
      // getRawValue allows to show value even if input is disabled in HTML or Typescript
      const formData = this.registerForm.getRawValue()
      const registerData = new RegisterData(
        formData.name,
        formData.surname,
        formData.email,
        formData.phone,
        formData.dni,
        formData.password,
        formData.repeat_password
      )
      this.authService.register(registerData).subscribe({
        next: (response) => {
          // Close modal showing we are awaiting for API response
          this.awaitingResponse.set(false);
          // Show successful register message

          // Empty form
          this.registerForm.reset();
        },
        error: (error) => {
          console.error(error)
          // Show error
        }
      })
    }
  }
}
