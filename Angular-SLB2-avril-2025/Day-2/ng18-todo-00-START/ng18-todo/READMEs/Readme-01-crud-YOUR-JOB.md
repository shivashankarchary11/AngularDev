## TP 01 CRUD

The exercise is broken down into steps and it is suggested to follow them in order

## 1. Create a property remainingTasks in AppComponent

Create a property remainingTasks in AppComponent named *remainingTasks* and initialize it to zero. Then show that prop
in HTML.

         export class AppComponent { remainingTasks = 0; }

## 2. Initialize a array of Todo(s) and show it in HTML

Initialize a array of Todo(s) (*todos : Todo[]*) with 4 Todo(s) and show those Todos in HTML. Each Todo should have 2
properties =>   completed : boolean and label : string + an id : number property. And one of those Todo(s) should be
already completed. You can use the util class.method TodoUtils.createTodo(label, completed) to create a Todo or create
them manually with a literal.

- first add *ngFor loop on the \<li>* to iterate on the array of Todos
- you could use the new flow-control syntax : @for
- https://angular.dev/guide/templates/control-flow

- To show the label of a Todo in HTML you can use the following syntax :

      {{todo.label}}

- to show the completed property of a Todo in HTML you can use [(ngModel)] or [checked] (see below)

  [(ngModel)]="todo.completed"
  [checked]="todo.completed"

## 3. Toggle the state of a task (property complete) between true/false when clicking on the checkbox

- if you used checked, you will have to add an event listener method catching the (change) event on the checkbox to be
  able to change the completed property on the targeted Todo. Both solutions are correct. => and in the method with (
  change) you will have to modify the completed property of the targeted Todo yourself (On the other hand ngModel does
  all that by itself but it is obsolete and difficult to test).

    - to toggle one completed of a Todo you have 2 options : click directly on the checkbox or check on the label (
      associated with a for attribute).

## 4. the label is ~~crossed~~ when completes (line-through)

Add the class  *line-through* on *\<li>* when the task is completed (complete===true)

      src/app/app.component.scss:
        .line-through {
            text-decoration: line-through;
        }   

Check the syntax for  [class] over internet (or in the slides)

https://www.telerik.com/blogs/angular-basics-conditional-classes-angular-ngclass

But in ng18+ it is best to use directly the "class" attribute (no imports to do)

- https://angular.dev/guide/templates/class-binding

## 5. Delete a Todo

when clicking on the button with an X on the same line than the task, the task should be removed from the list.

## 6. Add a Todo

Add a Todo when clicking typing text into the form.input + click enter or click on the Add button

- Do not add task with if the label is empty
- Clear the input value after the add.
- You have different solutions to instrument the Add with the \<input>, one of them is adding a [(ngModel)] to the
  input. Or a better more robust api with a FormControl. or you can use a template variable on the input (#myInput)
  and extract the value. You also will have to captue (keyup.enter) on the input to trigger the add. And a (click)
  on the Add button.
- if you capture (ngSubmit) on the form, you will have to add a type="submit" on the button to make it work. And that
  way you it's easier to capture only one (ngSubmit) event (instead of capture (keyup.enter) on the input and (click) on
  the button

## 7. Toggle all Todos to  complete or uncomplete state

When clicking on the checkbox on the top of the list, all Todos complete property should be toggled to the state of the
checkbox  (completed=true for checked and completed=false for unchecked).

- Also when all Todos "turn" as ALL completed whatever the action (for example when completing the last uncompleted Todo
  by clicking its local toggleOne checkbox), the toggle-all checkbox should be checked automatically.
- If one Todo is turned again to not competed or a new uncompelted Todo is added (uncompleted by default), the
  toggle-all checkbox should be unchecked automatically.
- To code that you have to defined a reused a method to check the state of component.todos array.
- And you have to execute that method in the 3 following cases for each action or init of the UI:
    - when clicking on the toggle-all checkbox
    - when adding a new Todo
    - when toggling one Todo

## 8. Show a message telling how many Todos are remaining

Show a message telling how many Todos are remaining. For example : "3 remaining tasks".

Possible Strategies :

- you can use a method to count the remaining Todos and show the result in the HTML.
- Or you can use a pipe to do the same thing.
- the pipe or the method should be used/called in the HTML with the following syntax : {{ myMethod() }} or {{ myPipe |
  myPipeArg }}
- the myMethod() could recompute the message using the todos array, or use directly remainingTasks property.
- the Pipe could have as entry the todos array or the remainingTasks property.
- you could even use the Pipe i18nPlural given by Angular.

Example using a i18nPlural pipe :

      <div>{{ messages.length | i18nPlural: {'=0': 'No messages.', '=1': 'One message.', 'other': '# messages.'} }}</div>

**********BUT********** since the chapter Pipe is after this exercise, you can use a method to compute the message !
And we will do better in next chapter with a pipe.

Depending on the remaining todos => the message SHOULD be :

- No todos remaining
- # todos remaining (# being the number of remaining todos)
- One todo remaining


