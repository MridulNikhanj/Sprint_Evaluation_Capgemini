import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Footer } from '../../../layout/footer/footer';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, Footer],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class Landing {}
