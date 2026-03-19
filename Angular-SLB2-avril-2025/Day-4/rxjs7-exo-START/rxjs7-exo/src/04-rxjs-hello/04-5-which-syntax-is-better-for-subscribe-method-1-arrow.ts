import {interval} from 'rxjs';


// @ts-ignore: testing this
this.gg = 'gg';
console.log('THIS', this); // { gg : 'gg'}

const myObs = interval(1000);

myObs.subscribe(
  {
    next: (v) => {
      // @ts-ignore:testing this
      console.log(v, this, this.constructor.name);
    },
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  }
);



