import { Observable } from 'rxjs';
import { MyObserver } from './my-observer';


const mySource = new Observable((observer) => {
  setTimeout(() => observer.next(1), 1000);
  setTimeout(() => observer.next(2), 2000);
  setTimeout(() => observer.next(3), 3000);
  setTimeout(() => observer.error(new Error('My Mistake!')), 4000);
  setTimeout(() => observer.complete(), 14000);
});

const mySource2 = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.next(3);
  observer.next(4);
  observer.error(new Error('My Mistake!'));
  observer.next(5);
  observer.complete();
});


// console.log(mySource2);
console.log(mySource);

mySource.subscribe(new MyObserver('source'));
// mySource2.subscribe(new MyObserver('source2'));


