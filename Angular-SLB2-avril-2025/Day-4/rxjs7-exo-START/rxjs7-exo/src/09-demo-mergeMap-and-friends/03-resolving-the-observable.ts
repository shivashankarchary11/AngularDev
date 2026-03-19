import { interval, of } from 'rxjs';
import { map, mergeAll, take } from 'rxjs/operators';

interval(200)
  .pipe(
    take(10),
    map(x => of(x * 2)),
  )
  .subscribe({
    next: obsOf => {
      console.log('Receiving Observable ... subscribing again');
      obsOf.subscribe({
        next: (value2) => console.log(`values2 : ${value2}`),
        error: (e2) => console.log(`error2: ${e2}`),
        complete: () => console.log('completed2')
      });
    },
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  });


/**
 *   take(10)
 *
 *   ----0----1----2----3-----...---10|-
 *
 *    map(x => Observable.of(x))
 *
 *   ----Obsof(0)----Obsof1----Obsof2----Obsof3-----....---Obsof10-|--
 *
 *
 */
