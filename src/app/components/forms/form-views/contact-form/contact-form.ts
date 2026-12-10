import { Component, signal } from '@angular/core';
import { ContactData } from '../../../../contracts/forms/contact-data';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from '../../../../services/api/message.service';
import { StrictStringValidator } from '../../validators/strictString.validator';
import { PhoneValidator } from '../../validators/phone.validator';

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

  constructor(private messageService: MessageService){
    this.formSubmitted.set(false)
    this.submitError.set(false)
  }

  // https://stackoverflow.com/questions/52315793/angular-template-driven-form-on-submit-validation
  sendContactForm(contactFormHtml: NgForm){
    if(contactFormHtml.valid){
      const formData = new ContactData(
        this.name,
        this.surname,
        this.email,
        this.phone,
        this.message
      )
      this.messageService.sendMessage(formData).subscribe({
        next: (response) => {
          this.formSubmitted.set(true);
        },
        error: (error) => {
          this.submitError.set(true);
        }
      })
    }
  }
}
