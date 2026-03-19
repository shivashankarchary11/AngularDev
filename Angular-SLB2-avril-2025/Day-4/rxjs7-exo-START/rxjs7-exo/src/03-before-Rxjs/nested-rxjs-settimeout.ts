/* eslint-disable no-undef,no-unused-vars */


import {delay, switchMap, tap, timer} from 'rxjs';

// timer(500).subscribe(n => console.log('timer', n));

timer(1000)
  .pipe(
    tap(() => console.log(1)),
    switchMap(() => timer(1000)),
    tap(() => console.log(2)),
    switchMap(() => timer(1000)),
    tap(() => console.log(3)),
  ).subscribe({complete: () => console.log('ended')});

// or simpler
timer(1000)
  .pipe(
    tap(() => console.log(1)),
    delay(1000),
    tap(() => console.log(2)),
    delay(1000),
    tap(() => console.log(3)),
  ).subscribe({complete: () => console.log('ended')});

// timer(1000)
//   .pipe(
//     switchMap(() => {
//       console.log(1);
//       return timer(1000);
//     }),
//     switchMap(() => {
//       console.log(2);
//       return timer(1000);
//     }),
//     tap(() => console.log(3)),
//   ).subscribe({ complete: () => console.log('ended') });


// async function mySetTimeout(fn, time) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(fn()); // Handle resolve and reject
//         }, time);
//     });
// }
//
// async function main() {
//     await mySetTimeout(() => console.log(1), 1000);
//     await mySetTimeout(() => console.log(2), 1000);
//     await mySetTimeout(() => console.log(3), 1000);
// }
//
// main().finally(() => console.log('ended'));
//

// without the await/async syntax
// mySetTimeout(() => console.log(1), 1000)
//   .then(d => mySetTimeout(() => console.log(2), 1000))
//   .then(d => mySetTimeout(() => console.log(3), 1000));
