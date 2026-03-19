import { Subject } from 'rxjs';

class Data { constructor(public msg: string) { } }

const data$: Subject<Data> = new Subject();

data$.subscribe(
    d => console.log('DATA RECEIVED', d),
    e => console.log('ERROR RECEIVED', e),
    () => console.log('COMPLETED'));

setTimeout(
    () => data$.asObservable().subscribe(
        d => console.log('DATA_2 RECEIVED', d),
        e => console.log('ERROR_2 RECEIVED', e),
        () => console.log('COMPLETED_2'))
    , 2500);

setTimeout(() => data$.next(new Data('data#1')), 1000);
setTimeout(() => data$.next(new Data('data#2')), 2000);

setTimeout(() => data$.next(new Data('data#3')), 3000);
setTimeout(() => data$.next(new Data('data#4')), 4000);
setTimeout(() => data$.complete(), 5000);

// setTimeout(() => data$.next(new Data('data#6')), 6000);


// Other syntax for subscribe

// const myObserver = {
//
//     next(d) {
//         console.log('DATA', d)
//     },
//
//     error(e) {
//         console.log('ERROR', e);
//
//     },
//
//     complete() {
//         console.log('COMPLETE');
//     }
//
// };


// data$.asObservable().subscribe(myObserver);