import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TodoService } from '../todo.service';
import { Todo } from '../todo.model';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todoForm: FormGroup;
  todos: Todo[] = [];
  editingId: number | null = null;

  constructor(private fb: FormBuilder, private todoService: TodoService) {
    this.todoForm = this.fb.group({
      title: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.todos = this.todoService.getTodos();
  }

  submit() {
    const title = this.todoForm.value.title.trim();
    if (!title) return;

    if (this.editingId) {
      this.todoService.updateTodo(this.editingId, title);
      this.editingId = null;
    } else {
      this.todoService.addTodo(title);
    }

    this.todoForm.reset();
    this.load();
  }

  startEdit(todo: Todo) {
    this.editingId = todo.id;
    this.todoForm.setValue({ title: todo.title });
  }

  cancelEdit() {
    this.editingId = null;
    this.todoForm.reset();
  }

  toggle(todo: Todo) {
    this.todoService.toggleTodo(todo.id);
    this.load();
  }

  remove(todo: Todo) {
    this.todoService.deleteTodo(todo.id);
    this.load();
  }

  clearCompleted() {
    this.todoService.clearCompleted();
    this.load();
  }
}
