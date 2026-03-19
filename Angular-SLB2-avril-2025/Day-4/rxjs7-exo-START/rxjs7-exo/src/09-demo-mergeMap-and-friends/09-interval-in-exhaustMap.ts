import { interval } from 'rxjs';
import { exhaustMap, map, take } from 'rxjs/operators';

/**
 * replacing timer() which only gives ONE event by interval().take(3)
 * to have 3 events.
 * NOTE: similar to concatMap: only ONE sub-stream at a time.
 * BUT not buffering the incoming event during that 'life'.
 * When the first sub-stream is completed,
 * will subscribe to the next incoming event
 */
interval(1000)
  .pipe(
    take(5),
    // tap(x => console.log('TAP:', x)),
    // tap(d => this.data = d,),
    exhaustMap(x => interval(400).pipe(
      take(5),
      map(n => '' + x + n)
    ))
  )
  .subscribe({
    next: value => console.log(`value: ${value}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });


