//import {interval, Observable, Subscription} from 'rxjs';

// const myObs: Observable<number> = interval(1000);

// const sub: Subscription = myObs.subscribe({
//   next: (v) => console.log(v),
//   error: (e) => console.log(e),
//   complete: () => console.log('completed')
// });

// setTimeout(() => sub.unsubscribe(), 5100);

// import { from } from 'rxjs';
// import { filter, map, toArray } from 'rxjs/operators';


// const input = ['1', '1', 'foo', '2', '3', '5', 'bar', '8', '13', '100'];

// from(input).pipe(
//   filter(value => !isNaN(Number(value))),
//   map(value => Number(value)),
//   toArray()
// ).subscribe({
//   next: (arr) => {
//     const sum = arr.reduce((acc, val) => acc + val, 0);
//     console.log('Sum:', sum); 
//   },
//   error: (err) => console.error(err),
//   complete: () => console.log('Completed')
// });


import { from } from 'rxjs';
import { filter, map, reduce } from 'rxjs/operators';

const input = ['1', '1', 'foo', '2', '3', '5', 'bar', '8', '13','100'];

from(input).pipe(
  filter(value => !isNaN(Number(value))),      
  map(value => Number(value)),                 
  reduce((acc, val) => acc + val, 0)           
).subscribe({
  next: (sum) => console.log('Sum:', sum),     
  complete: () => console.log('Completed')
});



