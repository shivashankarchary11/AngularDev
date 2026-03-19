import {Observable, Subscriber} from 'rxjs';
import {catchError} from 'rxjs/operators';

let v1 = null;
let v2 = null;
let v3 = null;
let v5 = null;
let v6 = null;
const msgError = 'mon erreur!';
const ve = null;

const source = new Observable((observer: Subscriber<number>) => {
  setTimeout(() => {
    if (!v1) {
      v1 = '1_first';
    } else if (v1 === '1_first') {
      v1 = '1_second';
    } else if (v1 === '1_second') {
      v1 = '1_third';
    } else if (v1 === '1_third') {
      v1 = '1_fouth';
    } else {
      v1 = '1_fith';
    }
    return observer.next(v1);
  }, 1000);
  setTimeout(() => {
    if (!v2) {
      v2 = '2_first';
    } else if (v2 === '2_first') {
      v2 = '2_second';
    } else {
      v2 = '2_third';
    }
    return observer.next(v2);
  }, 2000);
  setTimeout(() => {
    if (!v3) {
      v3 = '3_first';
    } else if (v3 === '3_first') {
      v3 = '3_second';
    } else {
      v3 = '3_third';
    }
    return observer.next(v3);
  }, 3000);
  setTimeout(() => observer.error(new Error(msgError + (ve))), 4000);
  setTimeout(() => {
    if (!v5) {
      v5 = '5_first';
    } else if (v5 === '5_first') {
      v5 = '5_second';
    } else {
      v5 = '5_third';
    }
    return observer.next(v5);
  }, 5000);
  setTimeout(() => {
    if (!v6) {
      v6 = '6_first';
    } else if (v6 === '6_first') {
      v6 = '6_second';
    } else {
      v6 = '6_third';
    }
    return observer.next(v6);
  }, 6000);
  // 14 sec helps finding out what is going on.
  setTimeout(() => observer.complete(), 14000);
});

source.pipe(
  catchError((e, originalObservable) => {
      console.log('IN catchError:', e.message);
      return originalObservable;
    }
  )
).subscribe({
  next: value => console.log(`value: ${value}`),
  error: e => console.log(`error: ${e}`),
  complete: () => console.log('complete')
});




