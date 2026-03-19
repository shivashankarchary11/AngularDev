// this is to simulate major computation/big rendering tree/etc.
// eslint-disable-next-line no-unused-vars
function sleep(time = 0) {
    const wakeUpTime = Date.now() + time;
    // eslint-disable-next-line no-empty
    while (Date.now() < wakeUpTime) {
    }
}

[1, 2, 3, 4].forEach(
  i => {
      setTimeout(function () {
          console.log('processing ' + i);
      }, i * 1000);
      i = 8;
  }
);

console.log('FINI ?');

