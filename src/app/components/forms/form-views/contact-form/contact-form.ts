import { Component } from '@angular/core';
import { ContactData } from '../../../../contracts/forms/contact-data';
import { FormsModule } from '@angular/forms';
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

  constructor(private messageService: MessageService){}

  sendContactForm(){
    const formData = new ContactData(
      this.name,
      this.surname,
      this.email,
      this.phone,
      this.message
    )
    this.messageService.sendMessage(formData).subscribe({
      next: (response) => {
        console.log(response)
      },
      error: (error) => {
        console.error(error)
      }
    })
  }
}
