import {Observable, Subscriber} from 'rxjs';
import {map} from 'rxjs/operators';
import {refCountLogger} from '../14-custom-operators/ref-count-logger-operator';

const source = new Observable((observer: Subscriber<number>) => {
  setTimeout(() => observer.next(1), 1000);
  setTimeout(() => observer.next(2), 2000);
  setTimeout(() => observer.next(3), 3000);
  setTimeout(() => observer.next(4), 4000);
  setTimeout(() => observer.next(5), 5000);
  setTimeout(() => observer.next(6), 6000);
  // 14 sec helps finding out what is going on.
  setTimeout(() => observer.complete(), 14000);
});

source.pipe(
  refCountLogger(c => console.log('after pipe() subscribers=', c)),
  map(x => 2 * x),
  refCountLogger(c => console.log('after map() subscribers=', c)),
  map(x => {
    if (x === 10) {
      throw new Error('Operator-error');
    } else {
      return x;
    }
  }),
  refCountLogger(c => console.log('before subscribe() subscribers=', c)),
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});

/*
With

source.pipe(
  refCountLogger(c => console.log('after pipe() subscribers=', c)),
  map(x => 2 * x),
  refCountLogger(c => console.log('before subscribe() subscribers=', c)),
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});


before subscribe() subscribers= 1
after map() subscribers= 1
after pipe() subscribers= 1
value: 2
value: 4
value: 6
value: 8
value: 10
value: 12
complete
after pipe() subscribers= 0
after map() subscribers= 0
before subscribe() subscribers= 0
*/

/*
With
source.pipe(
  refCountLogger(c => console.log('after pipe() subscribers=', c)),
  map(x => 2 * x),
  refCountLogger(c => console.log('after map() subscribers=', c)),
  map(x => {
    if (x === 10) {
      throw new Error('Operator-error');
    } else {
      return x;
    }
  }),
  refCountLogger(c => console.log('before subscribe() subscribers=', c)),
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});

before subscribe() subscribers= 1
after map() subscribers= 1
after pipe() subscribers= 1
value: 2
value: 4
value: 6
value: 8
error: Error: Operator-error
after pipe() subscribers= 0
after map() subscribers= 0
before subscribe() subscribers= 0

*/
