import {Observer} from 'rxjs';

/* eslint-disable  @typescript-eslint/explicit-module-boundary-types */

export class MyObserver implements Observer<never> {

  constructor(private name: string) {
  }

  next(value: never) {
    console.log(this.name + ' NEXT:', value);
  }

  error(error: never) {
    console.log(this.name + ' ERROR', error);
  }

  complete = () => console.log(this.name + ' COMPLETE');
}
