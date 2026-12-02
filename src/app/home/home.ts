import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  // property
  title: string = "Angular Basics"
   imageURL:string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYVxt6sNQ9DG16ODESSM3dQCcU5RPIJvXd5GX3hUWomFZke6XXp0-CEnI&s=10"
     username: string = ""
    // constructor
  // methods
  showAlert(){
    alert("Button Clicked!!")
  }
  getName(event:Event){
    const inputTag = event.target as HTMLInputElement
   this.username   = inputTag.value
 
  }
  showName(ageInput:HTMLInputElement){
    alert(this.username && ageInput.value? `Username is ${this.username} and Age  is ${ageInput.value}` :`Please fill the form`)
    this.username=""

  }
}
