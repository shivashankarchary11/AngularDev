import { Observable, Subscriber } from 'rxjs';
import { filter, map } from 'rxjs/operators';

const source = new Observable((observer: Subscriber<number>) => {
  setTimeout(() => observer.next(1), 1000);
  setTimeout(() => observer.next(2), 2000);
  setTimeout(() => observer.next(3), 3000);

  setTimeout(() => observer.error(new Error('mon erreur!')), 4000);

  setTimeout(() => observer.next(5), 5000);
  setTimeout(() => observer.next(6), 6000);

  setTimeout(() => observer.complete(), 14000);  // 14 sec helps finding out what is going on.
});

source.pipe(
  map((n: number) => n * 2),
  filter(n => n > 4),
  // Activate the catchError
  // catchError((e, originalObservable) => {
  //         console.log('IN catchError:', e.mess : age);
  // And try one by one the following syntax
  //         // return new Error('an error happened');
  //         // return throwError(e);
  //         // return throwError( new Error('new error'));
  //         // return throwError('erreur nouvelle');
  //         // return empty();
  //         // return never();
  //         // return originalObservable;
  //         // return of('data from error récupérée');
  //     }
  // )
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});
