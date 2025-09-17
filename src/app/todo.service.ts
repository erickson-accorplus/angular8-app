import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private storageKey = 'todos_v1';
  private todos: Todo[] = [];

  constructor() { this.load(); }

  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  private load() {
    const raw = localStorage.getItem(this.storageKey);
    this.todos = raw ? JSON.parse(raw) : [];
  }

  getTodos(): Todo[] {
    // return a copy to avoid accidental mutation
    return [...this.todos];
  }

  addTodo(title: string) {
    const id = this.todos.length ? Math.max(...this.todos.map(t => t.id)) + 1 : 1;
    this.todos.push({ id, title, completed: false });
    this.save();
  }

  toggleTodo(id: number) {
    const t = this.todos.find(x => x.id === id);
    if (t) { t.completed = !t.completed; this.save(); }
  }

  updateTodo(id: number, title: string) {
    const t = this.todos.find(x => x.id === id);
    if (t) { t.title = title; this.save(); }
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save();
  }

  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed);
    this.save();
  }
}
