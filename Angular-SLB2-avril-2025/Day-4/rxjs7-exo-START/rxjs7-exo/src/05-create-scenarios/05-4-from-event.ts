import {fromEvent} from 'rxjs';
import '../../../style.css';


const click$ = fromEvent(document.querySelector('.mybutton'), 'click');

click$.pipe(
  // what you want
).subscribe({
  next: (v) => console.log('VALUE', v),
  error: (e) => console.log('ERROR', e),
  complete: () => console.log('completed')
});
