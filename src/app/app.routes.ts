import { Routes } from '@angular/router';
import path from 'path';
import { Todo } from './todo/todo';
import { TodoDetail } from './todo-detail/todo-detail';
import { Home } from './home/home';

export const routes: Routes = [
    { path: '', component: Todo },
    { path: 'todos', component: Todo },
    { path: 'todos/:id', component: TodoDetail }
];
