import { Component, signal } from '@angular/core';
import { ActivationCodeService } from '../../services/api/activation-code.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiresponseErrors } from '../../contracts/common/apiresponseErrors';

@Component({
  selector: 'app-activate-user',
  imports: [RouterLink],
  templateUrl: './activate-user.html',
  styleUrl: './activate-user.css',
})
export class ActivateUser{
  private activationCodeService: ActivationCodeService;
  private activatedRoute: ActivatedRoute;
  private activationCode: string
  public resultActivation = signal(false); // It indicates if used has been enabled or not
  public errorActivation = signal("") // It shows error from activation attempt

  constructor(activationCodeService: ActivationCodeService, activatedRoute: ActivatedRoute){
    this.activationCodeService = activationCodeService;
    this.activatedRoute = activatedRoute;
    this.resultActivation.set(false)
    this.activationCode = this.activatedRoute.snapshot.params["code"]

    this.activateUser(this.activationCode)
  }

  // BE CAREFUL: If render is PRERENDER, it will execute 2 times the request: one for client and one for server.
  // That way it will show a 404 error.
  private activateUser(code: string){
    if(!this.resultActivation()) {
      this.activationCodeService.activateUser(code).subscribe({
        next: (response) => {
          this.resultActivation.set(true)
        },
        error: (error: HttpErrorResponse) => {
          this.resultActivation.set(false)
          if(error.status === 404 || error.status === 410){
            const apiError: ApiresponseErrors<undefined> = error.error
            this.errorActivation.set(apiError.detail)
          }
        }
      })

    }
  }
}
