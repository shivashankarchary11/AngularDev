// this is to simulate major computation/big rendering tree/etc.
function sleep(time = 0) {
    const wakeUpTime = Date.now() + time;
    while (Date.now() < wakeUpTime) {
    }
}


// Async
function asyncForEach(array, cb) {
    array.forEach(
        function (i) {
            setTimeout(function () {
                cb(i);
            }, 0);
        }
    );
}

asyncForEach([1, 2, 3, 4], function (i) {
    console.log('processing async', i);
    sleep(1000);
});


console.log('END processing sync');
console.log('BEGIN processing async');

