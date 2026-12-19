import { Component, signal } from '@angular/core';
import { ContactData } from '../../../../contracts/forms/contact-data';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from '../../../../services/api/message.service';
import { StrictStringValidator } from '../../validators/strictString.validator';
import { PhoneValidator } from '../../validators/phone.validator';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule, StrictStringValidator, PhoneValidator],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  // Form inputs variables for template driven form
  // https://v20.angular.dev/guide/forms/template-driven-forms
  name: string = "";
  surname: string = "";
  email: string = "";
  phone: string = "";
  message: string = "";
  // Used to show form or message of submit success. We need signals to update html.
  // Not using signals don't update view when having provideZonelessChangeDetection (No zone.js) in app.config.ts
  formSubmitted = signal(false);
  submitError = signal(false)
  awaitingResponse = signal(false)
  // Errors from backend
  nameError = signal("")
  surnameError = signal("")
  emailError = signal("")
  phoneError = signal("")
  messageError = signal("")

  constructor(private messageService: MessageService){
    this.formSubmitted.set(false)
    this.submitError.set(false)
  }

  // https://stackoverflow.com/questions/52315793/angular-template-driven-form-on-submit-validation
  sendContactForm(contactFormHtml: NgForm){
    if(contactFormHtml.valid){
      this.awaitingResponse.set(true)
      const formData = new ContactData(
        this.name,
        this.surname,
        this.email,
        this.phone,
        this.message
      )
      this.messageService.sendMessage(formData).subscribe({
        next: (response) => {
          this.awaitingResponse.set(false)
          this.submitError.set(false) // Need to put this to show only success message
          this.formSubmitted.set(true);
        },
        error: (error: HttpErrorResponse) => {
          this.formSubmitted.set(false)
          this.submitError.set(true);
          if (error.status === 422){
            this.nameError.set(error.error.errors.name)
            this.surnameError.set(error.error.errors.surname)
            this.emailError.set(error.error.errors.email)
            this.phoneError.set(error.error.errors.phone)
            this.messageError.set(error.error.errors.message)
          }
        }
      })
    }
  }
}
