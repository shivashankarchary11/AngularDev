import {Component, OnInit} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faCoffee, faRemove} from '@fortawesome/free-solid-svg-icons';
import { Todo, TODO_FILTER_ENUM, TodoUtils } from './todo.model';
import { JsonPipe, UpperCasePipe } from '@angular/common';
import { FilteringPipe } from "./filtering.pipe";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    //     CommonModule, // to include NgFor + NgClass + NgIf in one import, but rather use @for + class + @if !
    ReactiveFormsModule, FormsModule,
    FontAwesomeModule, JsonPipe, UpperCasePipe,
    FilteringPipe
],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  faCoffee = faCoffee;
  faRemove = faRemove;
  TODO_FILTER_ENUM = TODO_FILTER_ENUM;
  filtering: TODO_FILTER_ENUM = TODO_FILTER_ENUM.ALL;


  constructor() {
    /**
     *       "no-console": 2,
     *       0 = off, 1 = warning, 2 = error
     *       you can write explicitly the value or use the shortcut
     *       "no-console": "error",
     *       "no-console": "warn",
     *       "no-console": "off",
     *       Same as
     *       "no-console": 0,
     *       "no-console": 1,
     *       "no-console": 2,
     */
    console.log('AppComponent constructor');
  }

  /**
   * could be needed
   */
  ngOnInit(): void {
    console.log('init');
  }
  todoInput = new FormControl('');

//
  // Answer tp step 1
  //
  remainingTodos = 0;
  //
  // Answer tp step 2
  //
  todos: Todo[] = [
    {id: 0, label: 'Go drink beers', completed: false}, // duck typing works fine!, but beware of id
    TodoUtils.createTodo('Sleep', true),
    TodoUtils.createTodo('Play sports'),
    TodoUtils.createTodo('Go to Mars'),
  ];

  // methods that COULD be used for the other steps
  // I used the prefix onXxxxx when the method is used in the template

  onRemoveTodo(todo: Todo): void {
    this.todos = this.todos.filter(t => t.id !== todo.id);
    this.remainingTodos--;
    console.log('onRemoveTodo', todo);
  }
  onAddTodo(): void {
    const label = this.todoInput.value?.trim();
    if (!label) return;
  
    const newTodo: Todo = TodoUtils.createTodo(label);
    this.todos.push(newTodo);
    this.todoInput.reset();
    this.updateRemaining(); 
    console.log('onAddTodo');
  }

  updateRemaining(): void {
    this.remainingTodos = this.todos.filter(t => !t.completed).length;
  }

  onToggleAll(valueChecked: boolean): void {
    console.log('onToggleAll', valueChecked);
    this.todos = this.todos.map(todo => ({
      ...todo,
      completed: valueChecked
    }));
  
    this.updateRemainingTodos();
  }
  updateRemainingTodos(): void {
    this.remainingTodos = this.todos.filter(todo => !todo.completed).length;
  }
    

  onToggleOne(todo: Todo): void {
    todo.completed = !todo.completed;
    this.updateRemainingTodos();
    console.log('onToggleOne', todo);
  }
  

}
