import { Component, signal } from '@angular/core';
import { ActivationCodeService } from '../../services/api/activation-code.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiresponseErrors } from '../../contracts/common/apiresponseErrors';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-activate-user',
  imports: [RouterLink],
  templateUrl: './activate-user.html',
  styleUrl: './activate-user.css',
})
export class ActivateUser{
  private activationCodeService: ActivationCodeService;
  private activatedRoute: ActivatedRoute;
  private activationCode: string;
  private title: Title;
  private meta: Meta;
  public resultActivation = signal(false); // It indicates if used has been enabled or not
  public errorActivation = signal(""); // It shows error from activation attempt

  constructor(
    activationCodeService: ActivationCodeService,
    activatedRoute: ActivatedRoute,
    title: Title,
    meta: Meta
  ){
    this.activationCodeService = activationCodeService;
    this.activatedRoute = activatedRoute;
    this.title = title;
    this.meta = meta;
    this.resultActivation.set(false);
    this.activationCode = this.activatedRoute.snapshot.params["code"];

    this.title.setTitle("User account activation - Easybank");
    // https://medium.com/@shravanvishwakarma5/meta-tags-in-angular-c483c3e6f0d4
    this.meta.addTags([
      {
        name: 'description', content: "User account activation."
      },
      {
        name: 'site', content: "Easybank"
      },
      {
        name: 'robots', content: 'noindex, nofollow'
      }
    ]);

    this.activateUser(this.activationCode)
  }

  // BE CAREFUL: If render is PRERENDER, it will execute 2 times the request: one for client and one for server.
  // That way it will show a 404 error.
  private activateUser(code: string){
    if(!this.resultActivation()) {
      this.activationCodeService.activateUser(code).subscribe({
        next: () => {
          this.resultActivation.set(true)
        },
        error: (error: HttpErrorResponse) => {
          this.resultActivation.set(false)
          if(error.status === 404 || error.status === 410){
            const apiError: ApiresponseErrors<undefined> = error.error
            this.errorActivation.set(apiError.detail)
          }
          this.errorActivation.set("There is a problem to activate your account. Try again later.")
        }
      })

    }
  }
}
