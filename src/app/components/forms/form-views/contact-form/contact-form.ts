import { Component } from '@angular/core';
import { ContactData } from '../../../../contracts/forms/contact-data';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [FormsModule],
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

  sendContactForm(){
    const formData = new ContactData(
      this.name,
      this.surname,
      this.email,
      this.phone,
      this.message
    )
    console.log(formData.getName())
  }
}
