import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { nameValidator, passwordMisMatchValidators } from '../custom-validators';

@Component({
  selector: 'app-reactive-forms',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.component.html',
  styleUrl: './reactive-forms.component.scss'
})
export class ReactiveFormsComponent {

  constructor(private fb: FormBuilder) { }
  //empName = new FormControl('',[Validators.required,Validators.minLength(3)])

  // empForm = new FormGroup({
  //   empName: new FormControl('',[Validators.required,Validators.minLength(3)]),
  //   email:new FormControl('',Validators.required),
  //   phone:new FormControl('',Validators.required)
  // })

  // empForm = this.fb.group({
  //   empName: this.fb.control('', [Validators.required, Validators.minLength(3)]),
  //   email: this.fb.control('', Validators.required),
  //   phone: this.fb.control('', Validators.required),
  //   skills: this.fb.array([
  //     this.fb.control('Angular',Validators.required),
  //     this.fb.control('JavaScript',Validators.required)
  //   ],Validators.required)
  // })

  empForm = this.fb.group({
    empName: this.fb.control('', [Validators.required, Validators.minLength(3), nameValidator]),
    email: this.fb.control('', Validators.required),
    phone: this.fb.control('', Validators.required),
    password: this.fb.control(''),
    confirmPassword: this.fb.control(''),
    skills: this.fb.array([
      this.fb.control('Angular', Validators.required),
      this.fb.control('Typescript', Validators.required)
    ], Validators.required),
    address: this.fb.group({
      city: this.fb.control('kjh', Validators.required),
      state: this.fb.control('', Validators.required),
      pincode: this.fb.control('', Validators.required)
    }),

  }, {
    validators: passwordMisMatchValidators
  })
  submit() {
    console.log(this.empForm.value);
  }

  get skills() {
    return this.empForm.get('skills') as FormArray
  }

  addSkills() {
    this.skills.push(this.fb.control('typescript'))
  }

  removeSkills(index: number) {
    this.skills.removeAt(index)
  }

  city() {
    const value = this.empForm.get('address.city')?.value
    console.log(value)
  }
}
