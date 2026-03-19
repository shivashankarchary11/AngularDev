import { interval, Subscription } from 'rxjs';
import { map, mergeMap, switchMap, take } from 'rxjs/operators';

/**
 * replacing timer() which only gives ONE event by interval().take(3)
 * to have 3 events
 */
let subscription: Subscription;

// subscription = interval(200)
//     .pipe(
//         take(5),
//         tap(x => console.log('TAP:', x)),
//         switchMap(x => interval(500)
//             .pipe(
//                 take(3),
//                 map(n => '' + x + n)
//             )
//         )
//     )
//     .subscribe({
//     next: value => console.log(`value: ${value}`),
//     error: e => console.log(`error: ${e}`),
//     complete: () => console.log('complete')
//   });

// TAP: 0
// TAP: 1
// TAP: 2
// TAP: 3
// TAP: 4
// value: 40
// value: 41
// value: 42
// complete

interval(200)
  .pipe(
    take(5),
    // tap(x => console.log('TAP:', x)),
    switchMap(x => interval(100)
      .pipe(
        take(5),
        map(n => '' + x + n)
      )
    )
  )
  .subscribe({
    next: value => console.log(`value: ${value}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });


