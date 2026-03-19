import { interval } from 'rxjs';
import { map, take } from 'rxjs/operators';

const myObs = interval(1000);
// const myObs = timer(0, 1000);

const foo = myObs.pipe(
  take(5),
  map(n => 2 * n)
)

console.log('before subscribe');


// foo.subscribe(  (v: number) => console.log(v) );

foo.subscribe(
  {
    next: (v) => console.log(v),
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  }
);
console.log('before setTimeout');

setTimeout(
  () => {
    foo.subscribe(
      {
        next: (v) => console.log('2', v),
        error: (e) => console.log('2', e),
        complete: () => console.log('2', 'completed')
      }
    );
  }
  , 2000);


console.log('end of main');


// in arrow callback this is what you expect!
// class U {
//   myObs;
//   data;

//   constructor() {
//     this.myObs = interval(1000);
//   }

//   execute() {

//     this.myObs.subscribe({
//       next: (v) => this.data = v,
//       error: (e) => console.log(e),
//       complete: () => console.log('completed')
//     });

//   }

// }
