import { interval, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

//replacing from by interval
// to validate the unsubscribe

// const foo: Observable<number> = from([1, 2, 3, 4, 5, 6])

const foo: Observable<number> = interval(1000)
  .pipe(
    map(n => 2 * n),
    filter(i => i < 8)
  );

const subscription = foo.subscribe({
  next: (v) => console.log(v),
  error: (e) => console.log(e),
  complete: () => console.log('completed')
});

setTimeout(() => subscription.unsubscribe(), 5000);




