import {Observable, Subscriber, tap} from 'rxjs';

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
  tap({
    next: d => console.log('tap', d),
    error: e => console.log('tap error', e),
    complete: () => console.log('tap complete'),
  })
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});

