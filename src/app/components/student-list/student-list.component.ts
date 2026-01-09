import { Component, Input, OnInit } from '@angular/core';
import { Istd } from 'src/app/models/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  @Input() std : Array<Istd> = []
  constructor() { }

  ngOnInit(): void {
  }

}
