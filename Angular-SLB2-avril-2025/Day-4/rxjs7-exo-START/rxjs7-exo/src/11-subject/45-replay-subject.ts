import { ReplaySubject } from 'rxjs';

class Data {
  constructor(public msg: string) { }
}

// cache infini
// const data$: ReplaySubject<Data> = new ReplaySubject<Data>();
// cache de profondeur 1
const data$: ReplaySubject<Data> = new ReplaySubject<Data>(1);

data$.subscribe({
  next: (v) => console.log('VALUE', v),
  error: (e) => console.log('ERROR', e),
  complete: () => console.log('COMPLETE')
});

console.log('NOTHING RECEIVED');


setTimeout(() =>
  data$.asObservable().subscribe({
    next: (v) => console.log('VALUE_2', v),
    error: (e) => console.log('ERROR_2', e),
    complete: () => console.log('COMPLETE_2')
  })
  , 2500);

setTimeout(() => data$.next(new Data('data#1')), 1000);
setTimeout(() => data$.next(new Data('data#2')), 2000);

setTimeout(() => data$.next(new Data('data#3')), 3000);
setTimeout(() => data$.next(new Data('data#4')), 4000);
setTimeout(() => data$.complete(), 5000);

setTimeout(() =>
  data$.asObservable().subscribe({
    next: (v) => console.log('VALUE_3', v),
    error: (e) => console.log('ERROR_3', e),
    complete: () => console.log('COMPLETE_3')
  })
  , 6000);