import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-forms',
  standalone: true,
  imports: [FormsModule,NgIf],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.scss'
})
export class FormsComponent {
 empName=''
 empEmail=''
 empPhone=''
 empStates=''
 isFormValid:boolean=false
  submit(contorls:NgForm){
   console.log(contorls.form.value);
   this.empEmail
   this.empName
   this.empPhone
   this.empStates
   this.isFormValid=true
  }
}
