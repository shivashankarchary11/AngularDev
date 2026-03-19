import {from, Observable} from 'rxjs';
import {filter, map} from 'rxjs/operators';
/*
 * from([1, 2, 3, 4, 5, 6])
 *      ---0---1---2---3---4---5---6---|--
 * map(x => 2*x)
 *      ---0---2---4---6---8--10---12--|--
 * filter(i => i < 8)
 *      ---0---2---4---6---------------|--
 *
 * Marble Syntax : --- time
 * [0-9 [a-z]] data event
 *  X  error
 *  |  end
 */
const foo: Observable<number> = from([1, 2, 3, 4, 5, 6])
  .pipe(
    map(n => 2 * n),
    filter(i => i < 8)
  );

const subscription = foo.subscribe({
  next: (v) => console.log(v),
  error: (e) => console.log(e),
  complete: () => console.log('completed')
});

setTimeout(() => subscription.unsubscribe(), 5000);




