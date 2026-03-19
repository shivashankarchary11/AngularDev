import {interval} from 'rxjs';
import {take} from 'rxjs/operators';

interval(500)
  .pipe(
    take(10),
  )
  .subscribe({
    next: (v: number) => console.log(v),
    error: (e) => console.log(e),
    complete: () => console.log('completed')
  });


