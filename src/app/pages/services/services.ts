import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cart } from '../cart/cart';
@Component({
  selector: 'app-services',
  imports: [CommonModule,Cart],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  services = [
    {
      icono: '🖥️',
      titulo: 'Web Development',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: true
    },
    {
      icono: '🌐',
      titulo: 'Digital Marketing',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: false
    },
    {
      icono: '🗂️',
      titulo: 'SaaS Products',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: false
    },
    {
      icono: '⚙️',
      titulo: 'Apps Development',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: false
    },
    {
      icono: '🔍',
      titulo: 'SEO Services',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: false
    },
    {
      icono: '📊',
      titulo: 'Data Analysis',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque repellendus minima reiciendis nobis dolore obcaecati.',
      activo: false
    }
  ];
}