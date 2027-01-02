import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Meta, Title, platformBrowser } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cookie-policy',
  imports: [Header, Footer],
  templateUrl: './cookie-policy.html',
  styleUrl: './cookie-policy.css',
})
export class CookiePolicy implements OnInit{
  private title = inject(Title);
  private meta = inject(Meta);
  private platformId = inject(PLATFORM_ID)

  ngOnInit(): void {
    this.title.setTitle("Cookie policy - Easybank")
    this.meta.addTags([
      {
        name: 'description', content: "Easybank's cookie policy: which cookies we use, what they do and how to disable them."
      },
      {
        name: 'keywords', content: "Cookie, policy, legal"
      },
      {
        name: 'robots', content: "index,follow"
      }
    ])
    // If we execute this part out of browser, we will get an error "localStorage is not defined"
    if(isPlatformBrowser(this.platformId)){
      const locale = localStorage.getItem("locale") ?? 'en'
      this.meta.addTag(
        {
          name: 'language', content: locale
        }
      )
    }
  }
}
