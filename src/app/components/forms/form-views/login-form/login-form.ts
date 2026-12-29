import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserValidator } from '../../validators/user.validator';
import { AuthService } from '../../../../services/api/auth.service';
import { LoginData } from '../../../../contracts/forms/login-data';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserRole } from '../../../../contracts/common/userRole';
import { ApiresponseErrors } from '../../../../contracts/common/apiresponseErrors';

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
    usercode: new FormControl("", {nonNullable: true, validators: UserValidator.validateUsercode()}),
    // Password must have at least 8 chars
    password: new FormControl("",  {nonNullable: true, validators: [Validators.required, Validators.minLength(8)]})
  })

  errors = signal("") // Errors when submitting form
  awaitingResponse = signal(false) // Shows gif when awaiting response from API after form submit
  usercodeError = signal("")
  passwordError = signal("")

  constructor(private authService: AuthService, private router: Router){}

  /**
  * Sends login form data to backend. If success, saves data in session storage and redirects
  * to client or admin dashboard. If not, shows error message.
  */
  submitLogin(){
    if(this.loginForm.valid){
      this.awaitingResponse.set(true)
      const formData = this.loginForm.getRawValue();
      const loginData = new LoginData(formData.usercode, formData.password);
      this.authService.login(loginData).subscribe({
        next: (response) => {
          this.awaitingResponse.set(false)
          this.errors.set("")
          this.usercodeError.set("")
          this.passwordError.set("")
          // Cookie with JWT is created with API automatically
          // Add data from API to Session storage
          sessionStorage.setItem("_easy_user", JSON.stringify(response.data))
          // Send to dashboard, for admin or client
          if(response.data.isEnabled && !response.data.isAccountLocked){
            switch(response.data.role){
              case(UserRole.ADMIN):
                this.router.navigateByUrl("/admin/dashboard");
                break;
              default:
                this.router.navigateByUrl("/client/dashboard");
            }
          } else {
            // Error if account is not enabled or is locked
            this.errors.set("Account is locked or not enabled.")
          }
        },
        error: (error: HttpErrorResponse) => {
          this.awaitingResponse.set(false)
          if(error.status === 401 || error.status === 404) {
            // Show credentials not valid message in frontend
            this.errors.set("Email or password are incorrect.")
          } else if (error.status === 422){
            this.usercodeError.set(error.error.errors.usercode)
            this.passwordError.set(error.error.errors.password)
          } else if (error.status === 403){
            const errorResponse: ApiresponseErrors<undefined> = error.error
            this.errors.set(errorResponse.detail)
          } else {
            this.errors.set("There is a problem in the system. Please try again later.")
          }
        }
      })
    }
  }
}
