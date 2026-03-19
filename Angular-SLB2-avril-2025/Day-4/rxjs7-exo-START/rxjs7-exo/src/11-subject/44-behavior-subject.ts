import {BehaviorSubject} from 'rxjs';

class Data {
  constructor(public msg: string) { }
}

const data$: BehaviorSubject<Data> = new BehaviorSubject(new Data('init'));

data$.subscribe(
  d => console.log('DATA RECEIVED', d),
  e => console.log('ERROR RECEIVED', e),
  () => console.log('COMPLETED'));

setTimeout(() =>
    data$.asObservable().subscribe(
      d => console.log('DATA_2 RECEIVED', d),
      e => console.log('ERROR_2 RECEIVED', e),
      () => console.log('COMPLETED_2'))
  , 2500);

setTimeout(() => data$.next(new Data('data#1')), 1000);
setTimeout(() => data$.next(new Data('data#2')), 2000);

setTimeout(() => data$.next(new Data('data#3')), 3000);
setTimeout(() => data$.next(new Data('data#4')), 4000);
setTimeout(() => data$.complete(), 5000);

// gives the current value
// data$.value;
// equivalent to :
// data$.pipe(first()).subscribe(v => {});
// but data$.value;  is SYNCHRONOUS
// const d = data$.getValue();

// const d = data$.pipe( first() ).subscribe( d => console.log(d))

// // emit one value (current cached value) and commit
// var newObs = of(data$.value);
//
// // 2nd solution
// var newObs2 = data$.pipe(take(1));
// var newObs3 = data$.pipe(first());
//
// setTimeout(() => {
//     newObs3.subscribe(d => console.log('FIRST ONLY should be 3', d),
//         e => {}, () => console.log('FIRST ONLY COMPLETION'));
// }, 3500);
