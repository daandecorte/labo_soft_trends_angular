import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ITodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [RouterLink, CommonModule, HttpClientModule], // ← include HttpClientModule
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {
  loading = true;
  todos: ITodo[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.http.get<ITodo[]>('https://jsonplaceholder.typicode.com/todos')
      .subscribe(data => {
        this.todos = data;
        this.loading = false;// Trigger change detection
      });
  }
}
