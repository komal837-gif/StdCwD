import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/models/student';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
@ViewChild ('stdForm') stdForm !: NgForm
@Output() emitGetStd = new EventEmitter<Istd>()
  constructor(private _uuidService:UuidService) { }

  ngOnInit(): void {
  }

  onStdAdd(){
    if(this.stdForm.valid){
      let stdObj:Istd={
        ...this.stdForm.value,
        stdId:this._uuidService.uuid()
      }
      this.emitGetStd.emit(stdObj)
    }
  }

}
