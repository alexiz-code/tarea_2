import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { Blog } from './pages/blog/blog';
import { ContactUs } from './pages/contact-us/contact-us';
import { Services } from './pages/services/services';
import { Pages } from './pages/pages/pages';
import { Portfolio } from './pages/portfolio/portfolio';
import { Cart } from './pages/cart/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Home,
    AboutUs,
    Blog,
    ContactUs,
    Services,
    Pages,
    Portfolio,
    Cart
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {
  protected readonly title = signal('mi-app');
}
