import {interval} from 'rxjs';

const myObs = interval(1000);

myObs.subscribe({
  next: (v) => console.log('VALUE', v),
  error: (e) => console.log('ERROR', e),
  complete: () => console.log('COMPLETE')
});



