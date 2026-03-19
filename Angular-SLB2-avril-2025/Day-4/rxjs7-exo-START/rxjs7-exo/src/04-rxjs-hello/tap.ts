import { interval } from 'rxjs';
import { map, tap } from 'rxjs/operators';

interval(1000)
  .pipe(
    tap((v) => console.log(v), (e) => console.log('myERROR', e), () => console.log('completed')),
    map(v => { throw new Error(""); }),
  ).subscribe(v => console.log('Value', v));
