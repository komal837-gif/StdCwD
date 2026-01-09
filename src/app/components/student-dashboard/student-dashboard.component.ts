import { Component, OnInit } from '@angular/core';
import { students } from 'src/app/consts/student';
import { Istd } from 'src/app/models/student';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  studentArr:Array<Istd> = students
  
  constructor() { }

  ngOnInit(): void {
  }

  onStdAdd(std:Istd){
    this.studentArr.push(std)
  }

}
