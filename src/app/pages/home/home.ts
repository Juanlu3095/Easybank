import { Component, OnInit } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ContactForm } from '../../components/forms/form-views/contact-form/contact-form';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, FormsModule, ContactForm],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  constructor(private router: Router){

  }

  ngOnInit(): void {
    
  }

  goToRegister(){
    // Must create url in routes for register
    this.router.navigate(['register'])
  }

}
