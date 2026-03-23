import { Component } from '@angular/core';
import { Cart } from '../cart/cart';
@Component({
  selector: 'app-pages',
  imports: [Cart],
  templateUrl: './pages.html',
  styleUrl: './pages.css',
})
export class Pages {}
