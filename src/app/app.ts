import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { masterService } from './master.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import {
  FormControl,
  FormControlName,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { max } from 'rxjs';
import { CustomValidators } from './validator';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, CommonModule, FormsModule, ReactiveFormsModule, NgIf, NgxPaginationModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  POSTS: any;
  page: number = 1;
  count: number = 0;
  tableSize: number = 10;
  arraylist: any[] = [];
  constructor(private service: masterService) {
    this.getdata();
  }

  userForm: FormGroup = new FormGroup(
    {
      id: new FormControl('', [Validators.required, Validators.maxLength(3)]),
      title: new FormControl('', [Validators.required, Validators.maxLength(10)]),
      views: new FormControl(''),
    },
    { validators: CustomValidators.passwordMatch }
  );

  getdata() {
    this.service.getalldatas().subscribe((data: any) => {
      // console.log(data);
      this.arraylist = data;
    });
  }

  submit() {
    if (this.userForm.valid) {
      this.service.adddata(this.userForm.value).subscribe((data: any) => {
        this.getdata();
      });
      console.log('valid submitted');
      console.log(this.userForm.value);
      this.getdata();
    } else {
      console.log('no valid data ');
    }
  }

  onEditdatas(id: number) {
    this.service.onEdit(id).subscribe((res: any) => {
      console.log('edit');
      this.userForm = new FormGroup({
        id: new FormControl(res.id),
        title: new FormControl(res.title),
        views: new FormControl(res.views),
      });
    });
  }

  delete(id: number) {
    this.service.onDelete(id).subscribe((datas: any) => {
      alert(this.userForm.value);
      console.log('delete');
      this.getdata();
    });
  }

   onTableDataChange(event: any) {
    this.page = event;
    this.getdata();
  }
}
