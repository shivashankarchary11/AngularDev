/* eslint-disable no-undef,no-unused-vars,@typescript-eslint/no-explicit-any */

import {delay, mergeMap, Observable, of, tap, throwError} from 'rxjs';

function rxjsRequest(args): Observable<any> {
  if (!args) {
    return throwError(() => new Error('Whoa! Something went wrong.'));
  } else {
    const data = {body: args + ' ' + Math.floor(Math.random() * 10)};
    return of(data).pipe(delay(500));
  }
}


rxjsRequest('First').pipe(
  tap(response => console.log(response.body)),
  mergeMap(() => rxjsRequest('Second')),
  tap(response => console.log(response.body)),
  mergeMap(() => rxjsRequest(null)),
  tap(response => console.log(response.body)),
).subscribe({
  next: (value) => console.log(value),
  error: (error) => console.log(error),
  complete: () => console.log('completed')
});

function nestedRxjs() {
  return rxjsRequest('First').pipe(
    tap(response => console.log(response.body)),
    mergeMap(() => rxjsRequest('Second')),
    tap(response => console.log(response.body)),
    mergeMap(() => rxjsRequest(null)),
    tap(response => console.log(response.body)),
  );
}

nestedRxjs().subscribe({
  next: (value) => console.log(value),
  error: (error) => console.log(error),
  complete: () => console.log('completed')
});
