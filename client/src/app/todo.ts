import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment.development';

export interface Todo {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private base = `${environment.apiURL}/api/todos`;

  constructor(private http: HttpClient) { }

  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.base);
  }

  addTodo(title: string): Observable<Todo> {
    return this.http.post<Todo>(this.base, { title });
  }

  deleteTodo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }

  updateTodo(todo: Todo) {
    return this.http.put<Todo>(`${this.base}/${todo.id}`, todo);
  }
}