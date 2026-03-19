import {interval, of} from 'rxjs';
import {debounceTime, mergeMap, switchMap, take} from 'rxjs/operators';

interval(1000)
  .pipe(
    debounceTime(100),
    take(10),
    mergeMap((x) => of(2 * x)),
  )
  .subscribe({
    next: value => console.log(`value: ${value} constructor ${value.constructor.name}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });

// interval(1000)
//   .pipe(
//     take(10),
//     map(() => [0, 1, 2, 3]),
//   )
//   .subscribe({
//     next: value => console.log(`value: ${value} constructor ${value.constructor.name}`),
//     error: e => console.log(`error: ${e}`),
//     complete: () => console.log('complete')
//   });

/**
 // mergeAll()
 *   take(10)
 *
 *   ------0------------1----------2---------3-----....-------10-|-
 *
 *    mergeMap(x => Observable.of(2 * x))
 *
 *   -------0----------2----------4---------6-------...------20--|--
 *
 */
