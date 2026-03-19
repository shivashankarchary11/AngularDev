import { interval } from 'rxjs';

// @ts-ignore: testing this
this.gg = 'gg';
console.log('THIS', this);

const myObs = interval(1000);

myObs.subscribe(
  {
    next(v) {
      // console.log(v, this);
      // @ts-ignore: testing this
      console.log(v, this, this.constructor.name);
    },
    error(e) {
      console.log(e);
    }
  }
);



