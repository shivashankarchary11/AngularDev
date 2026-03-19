import {Observable, Subscriber} from 'rxjs';
import {map} from 'rxjs/operators';
import {refCountLogger} from '../14-custom-operators/ref-count-logger-operator';

const source = new Observable((observer: Subscriber<number>) => {
  setTimeout(() => observer.next(1), 1000);
  setTimeout(() => observer.next(2), 2000);
  setTimeout(() => observer.next(3), 3000);
  setTimeout(() => observer.error(new Error('mon erreur!')), 4000);
  setTimeout(() => observer.next(5), 5000);
  setTimeout(() => observer.next(6), 6000);
  // 14 sec helps finding out what is going on.
  setTimeout(() => observer.complete(), 14000);
});

source.pipe(
  refCountLogger(c => console.log('after pipe() subscribers=', c)),
  map(x => 2 * x),
  refCountLogger(c => console.log('after map() subscribers=', c)),
  // catchError((e, originalObservable) => {
  //   console.log('IN catchError:', e.message);
  //   return throwError(() => new Error('a new error in throwError'));
  // }),
  refCountLogger(c => console.log('before subscribe() subscribers=', c)),
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});


/*
 after pipe() subscribers= 1
value: 1
value: 2
value: 3
error: Error: mon erreur!
after pipe() subscribers= 0
 */

/*
before subscribe() subscribers= 1
after pipe() subscribers= 1
value: 1
value: 2
value: 3
IN catchError: mon erreur!
after pipe() subscribers= 0
error: Error: a new error in throwError
before subscribe() subscribers= 0
*/

/*
before subscribe() subscribers= 1
after pipe() subscribers= 1
value: 1
value: 2
value: 3
IN catchError: mon erreur!
after pipe() subscribers= 0 >> after the error the ABOVE chain is unsubscribed
error: Error: a new error in throwError
before subscribe() subscribers= 0 >> receiving an Error
*/

