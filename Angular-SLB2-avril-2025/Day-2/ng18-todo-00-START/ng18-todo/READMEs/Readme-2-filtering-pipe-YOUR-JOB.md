# 02 filtering with Pipes

The feature goal if to show only the todos you want to see.

- ALL
- only ACTIVE (meaning not completed)
- only COMPLETED


## 3 Pipes to use and/or code

1. using the pipe "uppercase" show the label in capital letter to the user
2. Code and use a RemainingMessagePipe
    1. Usage :  {{todos |remainingTasks}}
    2. for no remaining todos it should return 'No remaining todo'
    3. for 1 remaining task it should return 'One remaining todos'
    4. for # remaining tasks it should return '# remaining todos'
3. Code and use a TodosFilterPipe
    1. the goal is to show only ACTIVE, or only COMPLETED tasks or ALL with the button in the footer
    2. Usage : *ngFor="let todo of ( todos | todosFilterPipe: todosFilterStatus)
    3. todosFilterStatus is a property on AppComponent you have to create
    4. todosFilterStatus is set by clicking on the button ALL, ACTIVE ro COMPLETE
    5. it could be useful to expose the Enum to the HTML context, you could achieve this by creating a public property
       named TASKS_FILTER_ENUM on AppComponent. The value of TASKS_FILTER_ENUM property should be TASKS_FILTER_ENUM.
    6. it looks like : TASKS_FILTER_ENUM = TASKS_FILTER_ENUM;

- when coding a new Pipe you should ask yourself if it should be pure or not. By default a pipe is pure.

````
@Pipe({
  name: 'thePipeName',
  pure: true   // default value
})
````
