import {Subject} from 'rxjs';

const subject$: Subject<string> = new Subject();

subject$.subscribe({
  next: value => console.log(`Observer1 value: ${value}`),
  error: e => console.log(`Observer1 error: ${e}`),
  complete: () => console.log('Observer1 complete')
});

subject$.next('Hello');

// subject$.error('my error');
subject$.next('World');

// subject$.complete();
