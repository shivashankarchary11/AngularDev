import {interval, of} from 'rxjs';
import {map, take} from 'rxjs/operators';

// of(1).subscribe(d => console.log(d));

interval(200)
  .pipe(
    take(10),
    map(x => of(x + 1))
  )
  .subscribe({
    next: (v) => console.log(v.constructor.name),
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  });

// of(1).subscribe({
//   next: (v) => console.log('value', v),
//   error: (e) => console.log('error', e),
//   complete: () => console.log('completed')
// });

// var toto;
// throwError(() => 1).subscribe({
//   next: (v) => console.log('value', v),
//   error: (e) => console.log('error', e),
//   complete: () => console.log('completed')
// });

/**
 *   take(10)
 *
 *   ----0----1----2----3-----...---10|-
 *
 *    map(x => Observable.of(x))
 *
 *   ----Obsof(0)----Obsof1----Obsof2----Obsof3-----....---Obsof10-|--
 *
 */
