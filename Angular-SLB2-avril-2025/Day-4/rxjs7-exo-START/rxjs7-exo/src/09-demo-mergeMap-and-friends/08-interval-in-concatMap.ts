import { interval } from 'rxjs';
import { concatMap, map, take } from 'rxjs/operators';

/**
 * replacing timer() which only gives ONE event by interval().take(3)
 * to have 3 events
 */
interval(200)
  .pipe(
    take(5),
    // tap(x => console.log('TAP:', x)),
    concatMap(x => {
      console.log('in concatMap ', x);
      return interval(400).pipe(
        take(5),
        map(n => '' + x + n)
      );
    })
  )
  .subscribe({
    next: value => console.log(`value: ${value}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });

