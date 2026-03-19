import { Observable, Subscriber, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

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
  catchError((e, originalObservable) => {
    console.log('IN catchError:', e.message);
    return throwError(() => new Error('a new error in throwError'));
  }
  )
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});




