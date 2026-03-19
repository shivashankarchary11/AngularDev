import { interval, tap } from 'rxjs';
import { map, mergeMap, take } from 'rxjs/operators';

/**
 * replacing timer() which only gives ONE event by interval().take(3)
 * to have 3 events
 */
interval(200)
  .pipe(
    take(5),
    tap(x => console.log('TAP:', x)),
    mergeMap(x => interval(400)
      .pipe(
        take(3),
        map(n => '' + x + n)
      )
    )
  )
  .subscribe({
    next: value => console.log(`value: ${value}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });


  // 01
  // 02
  // 03
  // 10
  // 11
  // 12
