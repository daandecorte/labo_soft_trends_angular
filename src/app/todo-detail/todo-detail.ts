import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
interface ITodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  standalone: true,
  selector: 'app-todo-detail',
  imports: [CommonModule, RouterLink, HttpClientModule],
  templateUrl: './todo-detail.html',
  styleUrl: './todo-detail.css',
})
export class TodoDetail implements OnInit {
  todo?: ITodo;
  loading = true;

  constructor(private route: ActivatedRoute, private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
        const id = params.get('id');

        this.loading = true;

        this.http
          .get<ITodo>(`https://jsonplaceholder.typicode.com/todos/${id}`)
          .subscribe(data => {
            this.todo = data;
            this.loading = false; // Trigger change detection
          });
      });
    }
}
