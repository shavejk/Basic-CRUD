import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Api } from './api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'frontend';
  studentForm: FormGroup;
  students: any = [];
  selectStudent: any = null;

  constructor(private fb: FormBuilder, private apiService: Api) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1)]],
      email: ['', [Validators.required, Validators.email]],
      studentClass: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    });
  }
  ngOnInit() {
    this.loadStudent();
  }
  loadStudent() {
    this.apiService.getStudents().subscribe((data: any) => {
      if (data) {
        this.students = data.student;
      } else {
        console.error('Something went wrong');
      }
    });
  }
  editStudent(student: any) {
    this.selectStudent = student;
    this.studentForm.patchValue({
      name: student.name,
      age: student.age,
      email: student.email,
      studentClass: student.studentClass,
      address: student.address,
      phone: student.phone,
    });
    console.log(student);
  }
  onSubmit() {
    // console.log(this.studentForm.value);
    if (this.studentForm.valid) {
      const studentData = this.studentForm.value;
      if (this.selectStudent) {
        this.apiService
          .updateStudent(this.selectStudent._id, studentData)
          .subscribe((response: any) => {
            if (response && response.status === 'success') {
              alert(response.message);
              this.loadStudent();
              this.studentForm.reset();
            }
          });
      } else {
        this.apiService.addStudent(studentData).subscribe(
          (response: any) => {
            if (response && response.status === 'success') {
              alert('Student Created Successfully!');
              this.loadStudent();
              this.studentForm.reset();
              this.selectStudent = null;
            } else {
              console.error('Failed to update a STudent');
            }
          },
          (error) => {
            console.error(error);
          }
        );
      }
    }
  }
  deleteStudent(student: any) {
    this.apiService.deleteStudent(student._id).subscribe((response: any) => {
      if (response && response.status === 'success') {
        alert(response.message);
        this.loadStudent();
      }
    });
  }
}
