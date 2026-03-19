import {interval, of} from 'rxjs';
import {map, mergeAll, take} from 'rxjs/operators';

interval(200)
  .pipe(
    take(10),
    map(x => of(2 * x)),
    // // observable
    mergeAll(),
  )
  .subscribe({
    next: value => console.log(`value: ${value}`),
    error: e => console.log(`error: ${e}`),
    complete: () => console.log('complete')
  });

/**
 *   take(10)
 *
 *   ------0------------1----------2---------3-----....-------10-|-
 *
 *    map(x => Observable.of(2*x))
 *
 *   ----Obsof(0)----Obsof2----Obsof4----Obsof6-----....---Obsof20-|--
 *
 *   mergeAll(); // no param
 *
 *   -------0----------2----------4---------6-------... ----20--|--
 *
 */

/**
 *
 *  in Marble Obsof if often represented as a spike
 *  I find this representation disturbing, the obs is just another data on the line...
 *  It is creating a sub-line when you subscribe to it.
 *  Here is the common representation:
 *
 *
 *   ----0----1----2----3-------
 *
 *    map(x => Observable.of(x))
 *
 *   ----(0)----(1)----(2)----(3)-------
 *         \     \      \      \
 *          0    1       2      3
 *          \     \       \      \
 *           _     _       -      -
 *           \     \        \      \
 *           v      v        v      v
 *
 *   mergeALl(); // no param
 *
 *   ----0----1----2----3-------
 *
 */
