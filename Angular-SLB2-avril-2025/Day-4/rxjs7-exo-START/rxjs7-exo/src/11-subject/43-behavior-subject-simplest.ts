import { BehaviorSubject } from 'rxjs';

const behaviorSubject$: BehaviorSubject<string> = new BehaviorSubject<string>('Hello');

behaviorSubject$.subscribe({
  next: value => console.log(`Observer1 value: ${value}`),
  error: e => console.log(`Observer1 error: ${e}`),
  complete: () => console.log('Observer1 complete')
});

console.log('BETWEEN');

behaviorSubject$.next('World');

console.log('The cache is filled with', behaviorSubject$.value);


console.log('AFTER emitting WORLD a new subscriber arrives');

behaviorSubject$.subscribe({
  next: value => console.log(`Observer2 value: ${value}`),
  error: e => console.log(`Observer2 error: ${e}`),
  complete: () => console.log('Observer2 complete')
})

