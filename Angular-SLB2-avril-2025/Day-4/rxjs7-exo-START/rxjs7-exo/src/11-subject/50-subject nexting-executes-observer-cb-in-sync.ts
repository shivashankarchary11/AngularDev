import { Subject } from 'rxjs';

class Data { constructor(public msg: string) { } }

const data$: Subject<Data> = new Subject();

data$.subscribe(
    d => console.log('DATA RECEIVED', d),
    e => console.log('ERROR RECEIVED', e),
    () => console.log('COMPLETED'));

data$.asObservable().subscribe(
    d => console.log('DATA_2 RECEIVED', d),
    e => console.log('ERROR_2 RECEIVED', e),
    () => console.log('COMPLETED_2'))

setTimeout(() => {
    data$.next(new Data('data#1'));
    console.log('**AFTER next**');

}, 1000);

/**
 * DATA RECEIVED Data { msg: 'data#1' }
 * DATA_2 RECEIVED Data { msg: 'data#1' }
 * ** AFTER next**
 * 
 *  AFTER-next arrives after all observers callback => so this proves
 *  that emission + observer.nect() callbacks are executed in SYNC
 * 
 * Those callback are NOT sent in future tasks in the task-queue, but executed immediately 
 * on the same "thread/task" as the subject.next() action
 * 
 */

