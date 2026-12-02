import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email:string=""
  password: string = ""
  loginRouter = inject(Router)  //dependecy injection 

  
  login() {
    if (this.email && this.password) {
    console.log(`Email is ${this.email}, Password is ${this.password}`)
      // navigate to home page
      this.loginRouter.navigateByUrl('/')
    } else {
      alert(`Please fill the form `)
    }
  }
}
