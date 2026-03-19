// this is to simulate major computation/big rendering tree/etc.
// eslint-disable-next-line no-unused-vars
function sleep(time = 0) {
  const wakeUpTime = Date.now() + time;
  // eslint-disable-next-line no-empty
  while (Date.now() < wakeUpTime) {
  }
}

// Too Easy !
// Using the 3rd param of setTimeout function to pass the param to the callback function
// [1, 2, 3, 4].forEach(
//   i => {
//       setTimeout(function (j) {
//           console.log('processing ' + j);
//       }, i * 1000, i);
//       i = 8;
//   }
// );

// With a closure around the i variable
[1, 2, 3, 4].forEach(
  i => {
    setTimeout(
      function (j) {
        console.log('inside closure', j);
        return () => console.log('processing ' + j);
      }(i)
      , i * 1000);
    i = 8;
  }
);

// With a closure around i using arrow function
// [1, 2, 3, 4].forEach(
//   i => {
//       setTimeout(
//         ((j) => () => console.log('processing ' + j))(i)
//         , i * 1000);
//       i = 8;
//   }
// );

console.log('FINI ?');

