import { Observable } from 'rxjs';
import { MyObserver } from './my-observer';

const mySource = new Observable((observer) => {
  setTimeout(() => observer.next(1), 1000);
  setTimeout(() => observer.next(2), 2000);
  setTimeout(() => observer.next(3), 3000);
  setTimeout(() => observer.complete(), 14000);
  return () => {
    console.log('From Callback scenario, Unsubscribing !');
  };
});

const subscription = mySource.subscribe(new MyObserver('source'));

setTimeout(() => {
  subscription.unsubscribe();
}, 5000);