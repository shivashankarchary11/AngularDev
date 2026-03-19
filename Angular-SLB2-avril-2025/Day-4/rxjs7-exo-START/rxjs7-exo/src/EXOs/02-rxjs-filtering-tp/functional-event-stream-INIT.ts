const myArray = ['1', '1', 'foo', '2', '3', '5', 'bar', '8', '13'];

// const source2 = from(['1', '1', 'foo', '2', '3', '5', 'bar', '8', '13'])
//   .pipe(
//   // YOUR JOB (same as above)
// );

const n = +'3'; // parseInt('3', 10)
console.log(n);
// TODO:
// - create a stream which emit one by one the values of the array myArray,
// - for that try 2 options :
//    - from
//    - interval + take (to reduce to 9 events) + map to return the good value from the array for each event
// Then
// - create a new stream that sum of all numbers in source.
// Use pure rxjs functions
// such as  reduce or  scan and filter (to exclude the NaN values)
// Note JS has a function isNaN() to check if a value is NaN

// HELP
// test with reduce and scan
//
// reduce
// https://rxjs.dev/api/operators/reduce
// scan() RxJS operator
// https://rxjs.dev/api/operators/scan
// it's like a reduce BUT but this operator emits the current accumulation state after each update
// scan( (acc, current) => acc + current, 0)
// 0 is init value in this example
