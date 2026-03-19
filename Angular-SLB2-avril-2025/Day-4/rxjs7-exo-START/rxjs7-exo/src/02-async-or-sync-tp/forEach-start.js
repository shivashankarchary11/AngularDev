// this is to simulate major computation/big rendering tree/etc.
function sleep(time = 0) {
    const wakeUpTime = Date.now() + time;
    while (Date.now() < wakeUpTime) {
    }
}

// TODO 1: test if this the callback functions are executed synchronously or asynchronously.
[1, 2, 3, 4].forEach(
  function (i) {
      console.log('processing ' + i);
      sleep(1000);
  }
);



