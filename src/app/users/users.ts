import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { Data } from '../services/data';


@Component({
  imports: [DatePipe, AsyncPipe],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users {
  todayDate = new Date()
  api = inject(Data)
  allUsers = this.api.getUserAPI()
  allTodos:any = signal([])

  constructor(){
    effect(()=>{{
      console.log("signal changes");
      
    }})
  }

  ngOnInit(){
   this.getAllTodoAPI();
  }

  getAllTodoAPI() {
    this.api.getAllTodoAPI().subscribe({
      next: (res: any) => {
        this.allTodos.set(res.slice(0, 10))
        console.log(this.allTodos());
        
      },
      error: (reason: any) => {
        console.log(reason);
      },
      complete: () => {
        console.log("API Call Completed");
      }
    })
  }
}
