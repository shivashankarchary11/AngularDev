import { first, interval, of, take, throwError } from 'rxjs';

// only one event with 0 value
// timer(500).subscribe({
//   next: (v) => console.log(v),
//   error: (e) => console.log(e),
//   complete: () => console.log('completed')
// });

// many values
// timer(500, 1000).subscribe({
//   next: (v) => console.log(v),
//   error: (e) => console.log(e),
//   complete: () => console.log('completed')
// });

// const obs: Observable<number> = interval(400);

// obs
//   .subscribe(console.log);

interval(500)
  .pipe(
    take(1),
    // first()
  )
  .subscribe({
    next: (v) => console.log(v),
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  });
console.log('END');



// throwError('pipo erreur')
//   .subscribe({
//     next: (v) => console.log(v),
//     error: (e) => console.log('error', e),
//     complete: () => console.log('completed')
//   });

