import {from, interval, Observable, of} from 'rxjs';
import {map, take} from 'rxjs/operators';

const foo: Observable<number> = from([1, 2, 3, 4, 5, 6]);

const foo2: Observable<number> = interval(1000)
  .pipe(
    take(6),
    map(n => n + 1)
  );

const foo3: Observable<number> = of(1, 2, 3, 4, 5, 6);

foo3.subscribe(
  (x) => console.log('next ' + x),
  (err) => console.log('error ', err),
  () => console.log('done'),
);

console.log(foo, foo2, foo3);
