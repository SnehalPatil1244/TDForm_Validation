import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  obj ={
  username: "SnehalPatil",
  email: "snehal@gmail.com",
  secrectQuestion: "favbook",
  answer: "Atomic Habits",
  issubscribed: true,
  macdevice: "phone"
}
  @ViewChild('singUp') singUp !: NgForm
  title = 'ReactiveForm_Validation';
username: any;

  onSubmit(){
    if(this.singUp.invalid){
      return  this.singUp.control.markAllAsTouched()
    }
    console.log(this.singUp.value);
    this.singUp.reset()
  }

  onEdit(){
    this.singUp.form.patchValue(this.obj)
  }
}
