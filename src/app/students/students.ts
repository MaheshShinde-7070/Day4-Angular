import { Component } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';

@Component({
  selector: 'app-students',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {}
