import {interval} from 'rxjs';

// const myObs = interval(1000);
//
// myObs.subscribe(
//   {
//     next: (v) => console.log(v),
//     error: (e) => console.log(e),
//     complete: () => console.log('completed')
//   }
// );

// or chained

interval(1000).subscribe({
  next: (v) => console.log('VALUE', v),
  error: (e) => console.log('ERROR', e),
  complete: () => console.log('COMPLETE')
});

