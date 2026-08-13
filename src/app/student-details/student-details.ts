import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails implements OnInit{
  id: string='';
  constructor(private route:ActivatedRoute){

  }
  ngOnInit(){
    this.id = this.route.snapshot.paramMap.get('id')||'';
  }
}
