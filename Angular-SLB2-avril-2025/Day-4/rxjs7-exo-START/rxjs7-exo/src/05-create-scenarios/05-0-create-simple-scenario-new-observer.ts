import { Observable } from 'rxjs';
import { MyObserver } from './my-observer';

const mySource = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.next(3);
  observer.next(3);
  observer.next(4);
  observer.next(5);
  observer.next(6);
  observer.complete();
});

const subscription = mySource.subscribe(new MyObserver('source'));

setTimeout(() => {
  subscription.unsubscribe();
}, 5000);