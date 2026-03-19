import { Pipe, PipeTransform } from '@angular/core';
import { Todo, TODO_FILTER_ENUM } from './todo.model';

@Pipe({
  name: 'filterTodosPipe',
  standalone: true
})
export class FilteringPipe implements PipeTransform {
  transform(todos: Todo[], filter: TODO_FILTER_ENUM): Todo[] {
    switch (filter) {
      case TODO_FILTER_ENUM.ACTIVE:
        return todos.filter(todo => !todo.completed);
      case TODO_FILTER_ENUM.COMPLETED:
        return todos.filter(todo => todo.completed);
      default:
        return todos; // 'ALL'
    }
  }
}
