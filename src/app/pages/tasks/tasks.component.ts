import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

import { Component, OnInit, signal, computed, effect, Pipe } from '@angular/core';
import { StatusPipe } from '../../pipes/status.pipe';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, PageHeaderComponent, StatusPipe ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {

    //todos: any[] = [];

  todos = signal<any[]>([]);

  completedCount = computed(() => this.todos().filter(t => t.completed).length);



  constructor(private http: HttpClient) {
   effect((): void => {
    console.log('Completed count changed:', this.completedCount());
  });
  
}




  ngOnInit(): void {
    this.http.get<any>("https://dummyjson.com/todos").subscribe((res)=>{
      //this.todos=res.todos;

      this.todos.set(res.todos);


    });
  }
}
