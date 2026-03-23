import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  posts = [
    {
      date: '05 oct 2022',
      imagen: 'https://images.pexels.com/photos/4866041/pexels-photo-4866041.jpeg',
      categoria: 'Hosting',
      autor: 'Allan Moore',
      titulo: 'How Litespeed Technology Works To Speed Up Your Site',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      color: '#7b3535'
    },
    {
      date: '15 sep 2022',
      imagen: 'https://images.pexels.com/photos/576739/pexels-photo-576739.jpeg',
      categoria: 'Web Dev',
      autor: 'Mhmd Amin',
      titulo: 'Give Your Website A New Look And Feel With Themes',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      color: '#6b4fa0'
    },
    {
      date: '27 aug 2022',
      imagen: 'https://images.pexels.com/photos/4482896/pexels-photo-4482896.jpeg',
      categoria: 'SEO',
      autor: 'Yusuf Amin',
      titulo: 'The Role Of Domain Names In SEO World Explained',
      descripcion: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      color: '#3a6bbf'
    }
  ];
}