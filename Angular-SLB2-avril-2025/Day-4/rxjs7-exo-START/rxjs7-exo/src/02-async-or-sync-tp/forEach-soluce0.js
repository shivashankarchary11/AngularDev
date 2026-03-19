// this is to simulate major computation/big rendering tree/etc.
function sleep(time = 0) {
    const wakeUpTime = Date.now() + time;
    // eslint-disable-next-line no-empty
    while (Date.now() < wakeUpTime) {
    }
}

// TODO 1: test if this the callback functions are executed synchronously or asynchronously.
[1, 2, 3, 4].forEach(
  function (i) {
      console.log('processing ' + i);
      sleep(1000 * i);
  }
);
console.log('END processing sync');
console.log('BEGIN processing async');

// TODO 2 : add some code to make the callback execute asynchronously (meaning: later in another job)
// you can designed a generic array function, or hard-code something just for this case.



